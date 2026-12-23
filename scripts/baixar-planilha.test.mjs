import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm, rmdir, unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { abas } from "../src/config/planilha.js";
import { fontes } from "../src/config/fontes.js";
import { lerCsv } from "../src/scripts/csv.js";
import { formatarCsv } from "./csv.mjs";
import { copiarFonte, gerarCopia } from "./baixar-planilha.mjs";

test("copia abas estáticas e fotos ativas sem baixar as abas ao vivo", async () => {
  const pasta = await mkdtemp(join(tmpdir(), "deelt-copia-"));
  const requisicoes = [];
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const fetch = mock.method(globalThis, "fetch", async (url) => {
    requisicoes.push(url);
    const aba = new URL(url).searchParams.get("sheet");
    if (!aba) return new Response(png);
    const colunas = abas[aba].colunas.map((coluna) => coluna.nome);
    const registro = (valores) => colunas.map((coluna) => valores[coluna] ?? "");
    const dados = aba === "pessoas" ? [
      registro({ nome: "Ana", ativo: "sim", foto: "https://example.org/foto.png" }),
      registro({ nome: "Bia", ativo: "sim", foto: "https://example.org/foto.png" }),
      registro({ nome: "Inativa", ativo: "não", foto: "https://example.org/privada.png" })
    ] : [];
    return new Response(formatarCsv([[...colunas, "extra"], ...dados]));
  });
  try {
    await gerarCopia(pasta);
    const matriz = lerCsv(await readFile(join(pasta, "pessoas.csv"), "utf8"));
    const foto = matriz[0].indexOf("foto");
    assert.match(matriz[1][foto], /^fotos\/ana-[a-f0-9]{64}\.png$/);
    assert.equal(matriz[1][foto], matriz[2][foto]);
    assert.equal(matriz[3][foto], "https://example.org/privada.png");
    assert.equal(matriz[0].includes("extra"), false);
    assert.equal(requisicoes.filter((url) => url === "https://example.org/foto.png").length, 1);
    assert.equal(requisicoes.some((url) => url.includes("privada.png")), false);
    assert.deepEqual(requisicoes.map((url) => new URL(url).searchParams.get("sheet")).filter(Boolean), Object.keys(abas));
    assert.equal((await readFile(join(pasta, matriz[1][foto]))).equals(png), true);
  } finally {
    fetch.mock.restore();
    for (const arquivo of await readdir(join(pasta, "fotos"))) await unlink(join(pasta, "fotos", arquivo));
    await rmdir(join(pasta, "fotos"));
    for (const arquivo of await readdir(pasta)) await unlink(join(pasta, arquivo));
    await rmdir(pasta);
  }
});

test("interrompe a cópia se a planilha estiver inacessível", async () => {
  const pasta = await mkdtemp(join(tmpdir(), "deelt-copia-erro-"));
  const fetch = mock.method(globalThis, "fetch", async () => new Response("", { status: 403 }));
  try {
    await assert.rejects(gerarCopia(pasta), /Aba pessoas: HTTP 403/);
  } finally {
    fetch.mock.restore();
    await rmdir(join(pasta, "fotos"));
    await rmdir(pasta);
  }
});

test("interrompe a cópia se uma foto ativa não puder ser baixada", async () => {
  const pasta = await mkdtemp(join(tmpdir(), "deelt-copia-foto-"));
  const fetch = mock.method(globalThis, "fetch", async (url) => {
    if (!new URL(url).searchParams.has("sheet")) return new Response("", { status: 403 });
    const colunas = abas.pessoas.colunas.map((coluna) => coluna.nome);
    const dados = { nome: "Ana", ativo: "sim", foto: "https://example.org/foto.png" };
    return new Response(formatarCsv([colunas, colunas.map((coluna) => dados[coluna] ?? "")]));
  });
  try {
    await assert.rejects(gerarCopia(pasta), /Foto de "Ana": HTTP 403/);
  } finally {
    fetch.mock.restore();
    await rmdir(join(pasta, "fotos"));
    await rmdir(pasta);
  }
});

test("copia a planilha de um colegiado com ID, inclusive a aba ao vivo, sem exigir fotos", async () => {
  const pasta = await mkdtemp(join(tmpdir(), "deelt-copia-colegiado-"));
  const fonte = { ...fontes.coee, googleSheetId: "teste", aoVivo: [] };
  const fetch = mock.method(globalThis, "fetch", async (url) => {
    const colunas = fonte.abas[new URL(url).searchParams.get("sheet")].colunas.map((c) => c.nome);
    return new Response(formatarCsv([colunas]));
  });
  try {
    await copiarFonte(fonte, pasta);
    const arquivos = await readdir(join(pasta, "colegiados/coee"));
    assert.deepEqual(arquivos.sort(), ["atendimento.csv", "documentos.csv", "integrantes.csv", "reunioes.csv"]);
  } finally {
    fetch.mock.restore();
    await rm(pasta, { recursive: true, force: true });
  }
});
