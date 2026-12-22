/*
 * Gera planilha/base-deelt.xlsx (para subir no Google Planilhas) e os CSV de
 * exemplo em public/dados/, a partir do esquema em src/config/planilha.js.
 *
 *   npm run planilha
 *
 * Rode de novo sempre que mudar o esquema. ATENÇÃO: sobrescreve o .xlsx.
 */
import ExcelJS from "exceljs";
import { mkdirSync } from "node:fs";
import { abas } from "../src/config/planilha.js";
import { exemplos } from "../planilha/exemplos.js";
import { escreverCsvs } from "./csv.mjs";

const SAIDA_XLSX = "planilha/base-deelt.xlsx";
const LINHAS_VALIDADAS = 500;
const WINE = "FF87303B";

const letra = (i) => String.fromCharCode(65 + i);
const paraData = (iso) => (iso ? new Date(`${iso}T12:00:00Z`) : null);

const wb = new ExcelJS.Workbook();
wb.creator = "Site DEELT";

// Aba de instruções
const leia = wb.addWorksheet("LEIA-ME");
leia.columns = [{ width: 18 }, { width: 110 }];
leia.addRow(["Planilha Base DEELT"]).font = { bold: true, size: 14 };
leia.addRow(["", "Cada aba alimenta uma parte do site. Não renomeie as colunas da linha 1: o site lê pelo nome."]);
leia.addRow(["", "Linhas com 'publicar' = não, ou sem os campos obrigatórios (negrito no cabeçalho), são ignoradas pelo site."]);
leia.addRow(["", "Compartilhe a planilha como 'qualquer pessoa com o link pode ver' e coloque o ID dela em src/config/planilha.js."]);
leia.addRow(["", "As linhas atuais são EXEMPLOS fictícios — apague e preencha com os dados reais."]);
leia.addRow([]);
for (const [nome, aba] of Object.entries(abas)) {
  leia.addRow([nome, aba.descricao]).getCell(1).font = { bold: true };
}

// Aba oculta com as opções das listas suspensas (uma coluna por lista).
const listas = wb.addWorksheet("listas", { state: "hidden" });
let colunaLista = 0;
function refLista(titulo, opcoes) {
  colunaLista += 1;
  const col = listas.getColumn(colunaLista);
  col.values = [titulo, ...opcoes];
  col.numFmt = "@";
  const l = col.letter;
  return `listas!$${l}$2:$${l}$${opcoes.length + 1}`;
}

for (const [nome, aba] of Object.entries(abas)) {
  const ws = wb.addWorksheet(nome, { views: [{ state: "frozen", ySplit: 1 }] });
  ws.columns = aba.colunas.map((c) => ({
    header: c.nome,
    key: c.nome,
    width: c.tipo === "data" ? 13 : c.tipo === "lista" ? 16 : Math.max(14, Math.min(48, c.nome.length + 24))
  }));

  const cab = ws.getRow(1);
  aba.colunas.forEach((c, i) => {
    const cell = cab.getCell(i + 1);
    cell.font = { bold: Boolean(c.obrigatoria), color: { argb: "FFFFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: c.obrigatoria ? WINE : "FF5B5B66" } };
    const nota = [c.obrigatoria ? "Obrigatória." : "Opcional.", c.nota, c.opcoes ? `Opções: ${c.opcoes.join(", ")}` : ""]
      .filter(Boolean).join(" ");
    cell.note = nota;
  });

  for (const linha of exemplos[nome] ?? []) {
    const valores = {};
    for (const c of aba.colunas) valores[c.nome] = c.tipo === "data" ? paraData(linha[c.nome]) : (linha[c.nome] ?? "");
    ws.addRow(valores);
  }

  aba.colunas.forEach((c, i) => {
    const col = letra(i);
    const faixa = `${col}2:${col}${LINHAS_VALIDADAS}`;
    if (c.tipo === "data") {
      ws.getColumn(i + 1).numFmt = "dd/mm/yyyy";
      ws.dataValidations.add(faixa, { type: "date", operator: "greaterThan", formulae: [new Date("2000-01-01")], allowBlank: true, showErrorMessage: true, error: "Use uma data (dd/mm/aaaa)." });
    }
    if (c.hora || c.semestre) ws.getColumn(i + 1).numFmt = "@"; // texto: o Google não transforma 17:10 em hora nem 2027.1 em número
    if (c.tipo === "lista") {
      // A lista fica na aba oculta "listas" (o Excel limita listas escritas na fórmula a 255 caracteres).
      const ref = refLista(`${nome}.${c.nome}`, c.opcoes);
      ws.dataValidations.add(faixa, { type: "list", allowBlank: !c.obrigatoria, formulae: [ref], showErrorMessage: true, error: "Escolha uma opção da lista." });
    }
    if (c.tipo === "referencia") {
      const [abaRef] = c.referencia.split(".");
      ws.dataValidations.add(faixa, { type: "list", allowBlank: false, formulae: [`${abaRef}!$A$2:$A$${LINHAS_VALIDADAS}`], showErrorMessage: true, error: "Use um id existente na aba pessoas." });
    }
  });
}

mkdirSync("planilha", { recursive: true });
await wb.xlsx.writeFile(SAIDA_XLSX);
escreverCsvs(abas, exemplos);
console.log(`Gerado: ${SAIDA_XLSX} e public/dados/*.csv`);
