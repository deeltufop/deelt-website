import { test } from "node:test";
import assert from "node:assert/strict";
import { filtrarPublicacoes } from "./busca-publicacoes.js";

const hoje = "2026-12-12";
const noticias = [
  { titulo: "Energia Elétrica", origem: "DEELT", data: "2026-12-01", data_expiracao: "2026-12-11" },
  { titulo: "Projetos", origem: "COEE", data: "2026-12-05", data_expiracao: "2026-12-12" },
  { titulo: "Pesquisa", origem: "DEELT", data: "2026-12-10", data_expiracao: "" }
];
const eventos = [
  { titulo: "Antigo", data_inicio: "2026-11-29", data_fim: "2026-12-02" },
  { titulo: "Em andamento", data_inicio: "2026-12-10", data_fim: "2026-12-14" },
  { titulo: "Futuro", data_inicio: "2027-01-03", data_fim: "" }
];

test("sem período, oculta expiradas mesmo com filtro por nome ou origem", () => {
  assert.deepEqual(filtrarPublicacoes("noticias", noticias, {}, hoje).map((n) => n.titulo), ["Projetos", "Pesquisa"]);
  assert.deepEqual(filtrarPublicacoes("noticias", noticias, { texto: "energia" }, hoje), []);
  assert.deepEqual(filtrarPublicacoes("noticias", noticias, { origem: "DEELT" }, hoje).map((n) => n.titulo), ["Pesquisa"]);
});

test("período inclui expiradas pela data de publicação e combina nome e origem", () => {
  const resultado = filtrarPublicacoes("noticias", noticias, { texto: "ELETRICA", origem: "DEELT", de: "2026-12-01", ate: "2026-12-01" }, hoje);
  assert.deepEqual(resultado.map((n) => n.titulo), ["Energia Elétrica"]);
  assert.deepEqual(filtrarPublicacoes("noticias", noticias, { ate: "2026-11-30" }, hoje), []);
});

test("sem período mostra somente eventos futuros ou em andamento", () => {
  assert.deepEqual(filtrarPublicacoes("eventos", eventos, {}, hoje).map((e) => e.titulo), ["Em andamento", "Futuro"]);
  assert.deepEqual(filtrarPublicacoes("eventos", eventos, { texto: "Antigo" }, hoje), []);
});

test("busca eventos que intersectam o período, inclusive eventos anteriores e de vários dias", () => {
  assert.deepEqual(filtrarPublicacoes("eventos", eventos, { de: "2026-12-01", ate: "2026-12-01" }, hoje).map((e) => e.titulo), ["Antigo"]);
  assert.deepEqual(filtrarPublicacoes("eventos", eventos, { de: "2026-12-12", ate: "2026-12-12" }, hoje).map((e) => e.titulo), ["Em andamento"]);
  assert.deepEqual(filtrarPublicacoes("eventos", eventos, { de: "2026-12-15" }, hoje).map((e) => e.titulo), ["Futuro"]);
});
