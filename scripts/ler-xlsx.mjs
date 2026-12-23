/* Leitura de um .xlsx: { cabecalhos: { aba: [colunas] }, dados: { aba: [{ coluna: valor }] } }. */
import ExcelJS from "exceljs";

const valor = (v) => (v && typeof v === "object" && !(v instanceof Date)
  ? (v.richText?.map((t) => t.text).join("") ?? v.text ?? v.result ?? v.hyperlink ?? "") : v);

export async function lerXlsx(arquivo, nomes) {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(arquivo);
  const dados = {}, cabecalhos = {};
  for (const nome of nomes) {
    const ws = wb.getWorksheet(nome);
    if (!ws) continue;
    const cabecalho = ws.getRow(1).values.slice(1);
    cabecalhos[nome] = cabecalho;
    dados[nome] = [];
    ws.eachRow((row, n) => {
      if (n === 1) return;
      const linha = {};
      cabecalho.forEach((col, i) => { linha[col] = valor(row.getCell(i + 1).value); });
      if (Object.values(linha).some((v) => v != null && v !== "")) dados[nome].push(linha);
    });
  }
  return { dados, cabecalhos };
}
