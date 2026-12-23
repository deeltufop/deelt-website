import { test } from "node:test";
import assert from "node:assert/strict";
import { fontes } from "../src/config/fontes.js";
import { colunasAusentes } from "../src/scripts/csv.js";
import { opcaoOficial } from "../src/scripts/texto-planilha.js";
import { lerXlsx } from "./ler-xlsx.mjs";

/* Planilhas do repositório: colunas certas, obrigatórias preenchidas e só opções das listas. */
for (const [nome, fonte] of Object.entries(fontes).filter(([, f]) => f.arquivo)) {
  test(`planilha do colegiado ${nome} segue o esquema`, async () => {
    const { dados, cabecalhos } = await lerXlsx(fonte.arquivo, Object.keys(fonte.abas));
    for (const [aba, esquema] of Object.entries(fonte.abas)) {
      assert.deepEqual(colunasAusentes(esquema, cabecalhos[aba] ?? []), [], `aba ${aba}`);
      dados[aba].forEach((linha, i) => esquema.colunas.forEach((c) => {
        const v = linha[c.nome], onde = `${aba}, linha ${i + 2}, coluna ${c.nome}`;
        if (c.obrigatoria) assert.ok(v, `${onde}: vazia`);
        if (v && c.opcoes) assert.ok(c.opcoes.includes(opcaoOficial(v, c.opcoes)), `${onde}: "${v}" fora da lista`);
        if (v && c.tipo === "data") assert.ok(v instanceof Date, `${onde}: não é data`);
      }));
    }
  });
}
