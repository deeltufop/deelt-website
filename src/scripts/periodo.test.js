import { test } from "node:test";
import assert from "node:assert/strict";
import { situacao, periodoTexto, anoFim, separarPorSituacao } from "./periodo.js";

const p = (inicio, fim) => ({ titulo: "x", inicio, fim });

test("situação pela data de hoje", () => {
  assert.equal(situacao(p("2026-03-01", "2027-02-28"), "2026-12-23"), "Em andamento");
  assert.equal(situacao(p("2025-03-01", "2025-12-31"), "2026-12-23"), "Encerrado");
  assert.equal(situacao(p("2027-02-01", "2027-03-31"), "2026-12-23"), "A iniciar");
  assert.equal(situacao(p("2026-03-01", "2026-12-23"), "2026-12-23"), "Em andamento");
});

test("período em mês/ano e ano de fim", () => {
  assert.equal(periodoTexto(p("2026-03-01", "2027-02-28")), "mar/2026 a fev/2027");
  assert.equal(anoFim(p("2006-03-01", "2007-02-28")), 2007);
});

test("data em texto livre ou invertida é recusada", () => {
  assert.throws(() => situacao(p("março de 2026", "2027-02-28")));
  assert.throws(() => situacao(p("2027-03-01", "2026-02-28")));
});

test("separa atuais e encerrados", () => {
  const { atuais, encerrados } = separarPorSituacao([p("2006-03-01", "2007-02-28"), p("2026-03-01", "2027-02-28"), p("2024-03-01", "2025-02-28")], "2026-12-23");
  assert.equal(atuais.length, 1);
  assert.deepEqual(encerrados.map((e) => e.fim), ["2025-02-28", "2007-02-28"]);
});
