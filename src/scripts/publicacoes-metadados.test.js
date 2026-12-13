import { test } from "node:test";
import assert from "node:assert/strict";
import { parseFrontmatter } from "astro/markdown";
import { dataPublicacao, validarPublicacao } from "./publicacoes-metadados.js";
import { prepararMarkdown } from "./markdown-publicacoes.js";

test("interpreta a tabela exportada do Docs e mantém o texto e a imagem", () => {
  const texto = '\n| publicar | SIM |\n| :---- | :---- |\n| Data | 10/12/2026 |\n| Título | Notícia |\n| origem | deelt |\n\n![foto](data:image/png;base64,abc)\n';
  const { frontmatter, content } = parseFrontmatter(prepararMarkdown(texto));
  const resultado = validarPublicacao("noticias", "exemplo.md", frontmatter, new Set());
  assert.equal(resultado.meta.data, "2026-12-10");
  assert.equal(resultado.meta.origem, "DEELT");
  assert.match(content, /data:image\/png;base64,abc/);
  assert.doesNotMatch(content, /publicar/);
});

test("aceita datas frequentes e rejeita datas impossíveis ou ambíguas", () => {
  for (const texto of ["10/12/2026", "2026-12-10", "10-12-2026", "10 de dezembro de 2026"]) {
    assert.equal(dataPublicacao(texto), "2026-12-10");
  }
  assert.equal(dataPublicacao(new Date("2026-12-10T00:00:00Z")), "2026-12-10");
  for (const texto of ["29/02/2027", "31/04/2026", "10/12/26", "10/12", "ontem"]) {
    assert.equal(dataPublicacao(texto), "");
  }
  assert.equal(dataPublicacao("29/02/2028"), "2028-02-29");
});

test("valida publicação, data final e conflito de nomes sem publicar rascunhos", () => {
  const ids = new Set();
  const meta = { publicar: true, titulo: "Notícia", data: "2026-12-10", origem: "DEELT" };
  assert.equal(validarPublicacao("noticias", "noticias/exemplo.md", meta, ids).id, "exemplo");
  assert.throws(() => validarPublicacao("noticias", "outro/exemplo.md", meta, ids), /duplicado/);
  assert.equal(validarPublicacao("noticias", "rascunho.md", { publicar: "NAO" }, ids), null);
  assert.throws(() => validarPublicacao("noticias", "sem-cabecalho.md", {}, ids), /publicar/);
  const evento = { publicar: "sim", titulo: "Evento", origem: "DEELT", data: "10/12/2026", data_inicio: "23/03/2027" };
  assert.throws(() => validarPublicacao("eventos", "evento.md", { ...evento, data: "31/02/2026" }, new Set()), /data ausente ou inválida/);
  assert.equal(validarPublicacao("eventos", "evento.md", evento, new Set()).meta.data, "2026-12-10");
  assert.throws(() => validarPublicacao("eventos", "evento.md", { ...evento, data_fim: "22/03/2027" }, new Set()), /data_fim/);
  assert.equal(validarPublicacao("eventos", "evento.md", { ...evento, data_fim: "25/03/2027" }, new Set()).meta.data_fim, "2027-03-25");
});

test("interpreta formatação e escapes do Docs nos metadados do evento", () => {
  const texto = '| publicar | sim |\n| :---- | :---- |\n| titulo | Evento |\n| data | 12-12-2026 |\n| data-inicio | 01-01-2027 |\n| origem | DEELT |\n| local | ICEA \\- João Monlevade |\n| resumo | **Mostra de Projetos** é um exemplo. |\n';
  const { frontmatter } = parseFrontmatter(prepararMarkdown(texto));
  const { meta } = validarPublicacao("eventos", "evento.md", frontmatter, new Set());
  assert.equal(meta.data, "2026-12-12");
  assert.equal(meta.data_inicio, "2027-01-01");
  assert.equal(meta.local, "ICEA - João Monlevade");
  assert.equal(meta.resumo, "Mostra de Projetos é um exemplo.");
});

test("valida a data opcional de expiração da notícia", () => {
  const meta = { publicar: "sim", titulo: "Notícia", origem: "DEELT", data: "10/12/2026" };
  assert.equal(validarPublicacao("noticias", "a.md", meta, new Set()).meta.data_expiracao, "");
  assert.equal(validarPublicacao("noticias", "a.md", { ...meta, "data-expiracao": "12-12-2026" }, new Set()).meta.data_expiracao, "2026-12-12");
  assert.throws(() => validarPublicacao("noticias", "a.md", { ...meta, data_expiracao: "09/12/2026" }, new Set()), /data_expiracao inválida/);
  assert.throws(() => validarPublicacao("noticias", "a.md", { ...meta, data_expiracao: "31/02/2027" }, new Set()), /data_expiracao inválida/);
  assert.equal(validarPublicacao("noticias", "a.md", { ...meta, publicar: "não", data_expiracao: "inválida" }, new Set()), null);
});

test("ignora campos opcionais inválidos com aviso, preservando a notícia", () => {
  const avisos = [];
  const meta = { publicar: "sim", titulo: "Notícia", origem: "DEELT", data: "10/12/2026", destaque: "talvez", link_inscricao: "javascript:alert(1)" };
  const resultado = validarPublicacao("noticias", "exemplo.md", meta, new Set(), (aviso) => avisos.push(aviso));
  assert.equal(resultado.meta.destaque, "não");
  assert.equal(resultado.meta.link_inscricao, "");
  assert.equal(avisos.length, 2);
});
