/* Escrita dos CSV em public/dados/ (mesmo formato que o Google entrega). */
import { mkdirSync, writeFileSync } from "node:fs";

const PASTA = "public/dados";

const celula = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const formatarCsv = (linhas) => linhas.map((linha) => linha.map(celula).join(",")).join("\n") + "\n";

/** Datas AAAA-MM-DD viram DD/MM/AAAA, como na planilha. */
const formatar = (coluna, valor) => {
  if (coluna.tipo === "data" && valor instanceof Date) {
    return valor.toISOString().slice(0, 10).split("-").reverse().join("/");
  }
  if (coluna.tipo === "data" && /^\d{4}-\d{2}-\d{2}$/.test(valor ?? "")) return valor.split("-").reverse().join("/");
  return valor ?? "";
};

export function escreverCsvs(abas, dadosPorAba, pasta = PASTA) {
  mkdirSync(pasta, { recursive: true });
  for (const [nome, aba] of Object.entries(abas)) {
    const linhas = [aba.colunas.map((c) => c.nome)];
    for (const linha of dadosPorAba[nome] ?? []) linhas.push(aba.colunas.map((c) => formatar(c, linha[c.nome])));
    writeFileSync(`${pasta.replace(/\/$/, "")}/${nome}.csv`, formatarCsv(linhas));
  }
}
