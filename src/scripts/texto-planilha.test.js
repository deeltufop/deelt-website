import { test } from "node:test";
import assert from "node:assert/strict";
import { opcaoOficial, ajustarMaiusculas } from "./texto-planilha.js";

test("listas aceitam maiúsculas, acentos e espaços sobrando", () => {
  assert.equal(opcaoOficial("DOCENTE ", ["Docente", "Técnico"]), "Docente");
  assert.equal(opcaoOficial("tecnico", ["Docente", "Técnico"]), "Técnico");
  assert.equal(opcaoOficial("laboratorio de  eletronica digital", ["Laboratório de Eletrônica Digital"]), "Laboratório de Eletrônica Digital");
  assert.equal(opcaoOficial("TERCA-FEIRA", ["Terça-feira"]), "Terça-feira");
  assert.equal(opcaoOficial("Outra coisa", ["Docente"]), "Outra coisa");
});

test("textos todo em maiúsculas viram nome próprio; o resto não muda", () => {
  assert.equal(ajustarMaiusculas("CARLOS HENRIQUE DA SILVA"), "Carlos Henrique da Silva");
  assert.equal(ajustarMaiusculas("ELT341 - PRINCÍPIOS DE ELETRÔNICA DIGITAL"), "ELT341 - Princípios de Eletrônica Digital");
  assert.equal(ajustarMaiusculas("MÁQUINAS ELÉTRICAS II"), "Máquinas Elétricas II");
  assert.equal(ajustarMaiusculas("PROFESSOR SUBSTITUTO"), "Professor Substituto");
  assert.equal(ajustarMaiusculas("Dr. Igor de Souza"), "Dr. Igor de Souza");
  assert.equal(ajustarMaiusculas("EE3"), "EE3");
});
