import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { fontes, urlGoogle } from "../src/config/fontes.js";
import { colunasAusentes, lerCsv } from "../src/scripts/csv.js";
import { slug, urlFoto } from "../src/scripts/formatos.js";
import { formatarCsv } from "./csv.mjs";

const LIMITE_IMAGEM = 10 * 1024 * 1024;
const PASTA = "public/dados/copia";

async function baixar(url, descricao, limite) {
  const resposta = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!resposta.ok) throw new Error(`${descricao}: HTTP ${resposta.status}`);
  const partes = [];
  let tamanho = 0;
  for await (const parte of resposta.body) {
    tamanho += parte.length;
    if (tamanho > limite) {
      throw new Error(`${descricao}: arquivo excede ${limite} bytes`);
    }
    partes.push(parte);
  }
  return Buffer.concat(partes);
}

export function extensaoImagem(bytes) {
  if (bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (["GIF87a", "GIF89a"].includes(bytes.subarray(0, 6).toString("ascii"))) return "gif";
  if (bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP") return "webp";
  throw new Error("Formato de imagem não suportado ou resposta não é uma imagem.");
}

/** Cópia da planilha do DEELT e, quando já têm ID, das planilhas dos colegiados. */
export async function gerarCopia(pasta = PASTA) {
  const { deelt, ...colegiados } = fontes;
  await copiarFonte(deelt, pasta);
  // As abas ao vivo dos colegiados também são copiadas: são a reserva se o Google não responder.
  for (const fonte of Object.values(colegiados)) if (fonte.googleSheetId) await copiarFonte({ ...fonte, aoVivo: [] }, pasta);
}

export async function copiarFonte(fonte, raiz) {
  const pasta = join(raiz, fonte.pasta);
  if (!fonte.googleSheetId) throw new Error("Configure o ID da planilha antes de gerar a cópia.");
  const fotos = new Map();
  await mkdir(fonte.abas.pessoas ? join(pasta, "fotos") : pasta, { recursive: true });

  for (const [nome, esquema] of Object.entries(fonte.abas)) {
    if (fonte.aoVivo.includes(nome)) continue;
    const url = urlGoogle(fonte.googleSheetId, nome);
    const matriz = lerCsv((await baixar(url, `Aba ${nome}`, 10 * 1024 * 1024)).toString("utf8"));
    const cabecalho = (matriz[0] ?? []).map((coluna) => coluna.trim().toLowerCase());
    const faltando = colunasAusentes(esquema, cabecalho);
    if (faltando.length) throw new Error(`Aba ${nome}: colunas ausentes: ${faltando.join(", ")}`);

    const colunas = esquema.colunas.map((coluna) => coluna.nome);
    const linhas = matriz.slice(1).map((valores) => colunas.map((coluna) => valores[cabecalho.indexOf(coluna)] ?? ""));
    if (nome === "pessoas") {
      const foto = colunas.indexOf("foto");
      const ativo = colunas.indexOf("ativo");
      const pessoa = colunas.indexOf("nome");
      for (const linha of linhas) {
        const link = linha[foto].trim();
        if (!link || !/^(sim|s|true|verdadeiro|x)$/i.test(linha[ativo].trim())) continue;
        if (!fotos.has(link)) {
          let origem;
          try {
            origem = new URL(urlFoto(link));
            if (!["http:", "https:"].includes(origem.protocol)) throw new Error("Protocolo não permitido.");
          } catch {
            throw new Error(`Foto de "${linha[pessoa]}": URL inválida.`);
          }
          const bytes = await baixar(origem.href, `Foto de "${linha[pessoa]}"`, LIMITE_IMAGEM);
          let extensao;
          try { extensao = extensaoImagem(bytes); }
          catch (erro) { throw new Error(`Foto de "${linha[pessoa]}": ${erro.message}`); }
          const arquivo = `${slug(linha[pessoa]) || "foto"}-${createHash("sha256").update(bytes).digest("hex")}.${extensao}`;
          await writeFile(join(pasta, "fotos", arquivo), bytes);
          fotos.set(link, `fotos/${arquivo}`);
        }
        linha[foto] = fotos.get(link);
      }
    }
    await writeFile(join(pasta, `${nome}.csv`), formatarCsv([colunas, ...linhas]), "utf8");
    console.log(`Aba ${nome}: ${linhas.length} registro(s).`);
  }
  console.log(`Cópia ${fonte.pasta || "do departamento"} gerada com ${fotos.size} foto(s).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  gerarCopia().catch((erro) => {
    console.error("Não foi possível gerar a cópia da planilha:", erro);
    process.exitCode = 1;
  });
}
