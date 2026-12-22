import { test } from "node:test";
import assert from "node:assert/strict";
import { faixas, horasInicio, horasFim, normalizarHora, faixasOcupadas, montarGrade, corDisciplina } from "./horarios.js";

const rotulos = (idx) => idx.map((i) => faixas[i].inicio);

test("as listas de horas têm só os horários das faixas de aula", () => {
  assert.equal(horasInicio[0], "09:30");
  assert.equal(horasFim.at(-1), "22:25");
  assert.ok(!horasInicio.includes("12:00") && !horasFim.includes("13:30"));
});

test("aceita a hora como o Google manda", () => {
  assert.equal(normalizarHora("17:10:00"), "17:10");
  assert.equal(normalizarHora("9:30"), "09:30");
  assert.equal(normalizarHora("17h10"), "17:10");
  assert.equal(normalizarHora("15h às 17h"), "");
});

test("a aula ocupa as faixas entre o início e o fim", () => {
  assert.deepEqual(rotulos(faixasOcupadas("17:10", "18:50")), ["17:10", "18:00"]);
  assert.deepEqual(rotulos(faixasOcupadas("15:25", "17:05")), ["15:25", "16:15"]);
  assert.deepEqual(rotulos(faixasOcupadas("13:30", "15:10")), ["13:30", "14:20"]);
  assert.deepEqual(faixasOcupadas("", "18:50"), []);
});

test("a grade coloca cada entrada no dia e nas faixas certas", () => {
  const grade = montarGrade([{ dia: "Segunda-feira", hora_inicio: "17:10", hora_fim: "18:50", titulo: "ELT341" }, { dia: "Domingo", hora_inicio: "10:20", hora_fim: "12:00" }]);
  const i = faixas.findIndex((f) => f.inicio === "17:10");
  assert.equal(grade[i][0][0].titulo, "ELT341");
  assert.equal(grade[i + 1][0][0].titulo, "ELT341");
  assert.equal(grade.flat(2).length, 2);
});

test("cada disciplina tem sempre a mesma cor", () => {
  assert.equal(corDisciplina("ELT341 - Princípios"), corDisciplina("elt341 - outro nome"));
});
