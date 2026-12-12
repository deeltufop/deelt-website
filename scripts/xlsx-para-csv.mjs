/*
 * Atualiza os CSV de public/dados/ a partir de planilha/base-deelt.xlsx.
 * Útil para testar localmente o que foi preenchido no .xlsx, antes de usar o Google.
 *
 *   npm run planilha:csv
 */
import ExcelJS from "exceljs";
import { abas } from "../src/config/planilha.js";
import { escreverCsvs } from "./csv.mjs";

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile("planilha/base-deelt.xlsx");

const valor = (v) => (v && typeof v === "object" && !(v instanceof Date) ? (v.text ?? v.result ?? v.hyperlink ?? "") : v);

const dados = {};
for (const nome of Object.keys(abas)) {
  const ws = wb.getWorksheet(nome);
  if (!ws) continue;
  const cabecalho = ws.getRow(1).values.slice(1);
  dados[nome] = [];
  ws.eachRow((row, n) => {
    if (n === 1) return;
    const linha = {};
    cabecalho.forEach((col, i) => { linha[col] = valor(row.getCell(i + 1).value); });
    if (Object.values(linha).some((v) => v !== null && v !== "")) dados[nome].push(linha);
  });
}
escreverCsvs(abas, dados);
console.log("CSV atualizados em public/dados/ a partir de planilha/base-deelt.xlsx");
