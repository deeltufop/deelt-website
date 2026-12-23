import { test } from "node:test";
import assert from "node:assert/strict";
import { agruparAtendimento, horaCurta, ordenarIntegrantes, papelIntegrante, tituloReuniao, vigente } from "./colegiado.js";

test("título da reunião sai do número e do tipo", () => {
  assert.equal(tituloReuniao({ numero: "132", tipo: "Ordinária" }), "132ª reunião ordinária");
  assert.equal(tituloReuniao({ numero: "132ª", tipo: "Ordinária" }), "132ª reunião ordinária");
  assert.equal(tituloReuniao({ numero: "", tipo: "Extraordinária" }), "Reunião extraordinária");
});

test("papel e ordem dos integrantes", () => {
  assert.equal(papelIntegrante({ funcao: "Membro", representacao: "Discente" }), "Representante discente");
  assert.equal(papelIntegrante({ funcao: "Coordenador(a)", representacao: "DEELT" }), "Coordenador(a)");
  const l = [["Ana", "Membro", "Discente"], ["Zeca", "Membro", "DECEA"], ["Bia", "Membro", "DEELT"], ["Rui", "Coordenador(a)", "DEELT"]]
    .map(([nome, funcao, representacao]) => ({ nome, funcao, representacao }));
  assert.deepEqual(ordenarIntegrantes(l).map((x) => x.nome), ["Rui", "Bia", "Zeca", "Ana"]);
});

test("mandato vale até o último dia", () => {
  const m = { inicio: "2026-01-01", fim: "2026-12-31" };
  assert.equal(vigente(m, "2026-12-31"), true);
  assert.equal(vigente(m, "2027-01-01"), false);
});

test("atendimento agrupa os dias do mesmo setor", () => {
  assert.equal(horaCurta("09:30"), "9h30");
  const linha = { setor: "Secretaria do Colegiado e NDE", email: "x@ufop.edu.br", hora_inicio: "13:00", hora_fim: "17:00" };
  const [s] = agruparAtendimento([{ ...linha, dia: "Terça-feira" }, { ...linha, dia: "Quinta-feira" }]);
  assert.deepEqual(s.horarios, ["Terça-feira, 13h às 17h", "Quinta-feira, 13h às 17h"]);
});
