/*
 * Atualiza os CSV de public/dados/ a partir de planilha/base-deelt.xlsx.
 * Útil para testar localmente o que foi preenchido no .xlsx, antes de usar o Google.
 * (As planilhas dos colegiados não precisam disto: ver scripts/planilhas-colegiados.mjs.)
 *
 *   npm run planilha:csv
 */
import { abas } from "../src/config/planilha.js";
import { escreverCsvs } from "./csv.mjs";
import { lerXlsx } from "./ler-xlsx.mjs";

const { dados } = await lerXlsx("planilha/base-deelt.xlsx", Object.keys(abas));
escreverCsvs(abas, dados);
console.log("CSV atualizados em public/dados/ a partir de planilha/base-deelt.xlsx");
