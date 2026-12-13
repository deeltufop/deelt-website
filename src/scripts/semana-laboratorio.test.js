import { test } from "node:test";
import assert from "node:assert/strict";
import { primeiraHora, montarSemana } from "./semana-laboratorio.js";
import { utilizacao } from "../data/laboratorio-digital-exemplo.js";
import { localizar } from "../config/navegacao.js";

test("as abas do laboratório mantêm Infraestrutura no menu e indicam a seção correta", () => {
  for (const [sufixo, id] of [["", "normas"], ["equipe/", "equipe"], ["calendario/", "calendario"], ["monitoria/", "monitoria"]]) {
    const resultado = localizar(`departamento/infraestrutura/eletronica-digital/${sufixo}`);
    assert.equal(resultado.pagina.id, "infraestrutura");
    assert.equal(resultado.subpagina.id, "eletronica-digital");
    assert.equal(resultado.aba.id, id);
  }
});

test("a semana associa eventos aos dias e ocupa todas as horas do intervalo", () => {
  const evento = { dia: 1, inicio: 9, fim: 11, titulo: "Aula" };
  const grade = montarSemana([evento]);
  assert.equal(grade[9 - primeiraHora][1], evento);
  assert.equal(grade[10 - primeiraHora][1], false);
  assert.equal(grade[11 - primeiraHora][1], null);
  assert.doesNotThrow(() => montarSemana(utilizacao));
});

test("a semana recusa horários inválidos e sobrepostos", () => {
  const evento = { dia: 0, inicio: 9, fim: 11, titulo: "Aula" };
  assert.throws(() => montarSemana([evento, { ...evento, inicio: 10, fim: 12 }]), /sobrepostos/);
  assert.throws(() => montarSemana([{ ...evento, inicio: 7 }]), /inválido/);
  assert.throws(() => montarSemana([{ ...evento, dia: 5 }]), /inválido/);
});
