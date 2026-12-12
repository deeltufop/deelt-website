import { test } from "node:test";
import assert from "node:assert/strict";
import { corDaArea, selecionarDocentes } from "./docentes.js";

const docentes = [
  { nome: "Zélia", area: "Sistemas de Controle", cargo: "", email: "", sala: "" },
  { nome: "Ana", area: "Sistemas de Eletrônicos", cargo: "", email: "", sala: "" },
  { nome: "Bruno", area: "Sistemas de Controle", cargo: "", email: "", sala: "" },
  { nome: "Carlos", area: "", cargo: "", email: "", sala: "" }
];

test("reconhece as áreas da planilha e usa cor neutra para desconhecidas", () => {
  assert.equal(corDaArea("Sistemas de Telecomunicações"), "telecomunicacoes");
  assert.equal(corDaArea("Sistemas Elétricos de Potência"), "potencia");
  assert.equal(corDaArea("Sistemas de Controle"), "controle");
  assert.equal(corDaArea("Sistemas de Eletrônicos"), "eletronica");
  assert.equal(corDaArea("Outra área"), "outra");
});

test("busca sem diferenciar acentos e ordena por nome ou área", () => {
  assert.deepEqual(selecionarDocentes(docentes, "eletronicos", "area").map((p) => p.nome), ["Ana"]);
  assert.deepEqual(selecionarDocentes(docentes, "", "nome").map((p) => p.nome), ["Ana", "Bruno", "Carlos", "Zélia"]);
  assert.deepEqual(selecionarDocentes(docentes, "", "area").map((p) => p.nome), ["Carlos", "Bruno", "Zélia", "Ana"]);
  assert.equal(selecionarDocentes(docentes, "inexistente", "area").length, 0);
});
