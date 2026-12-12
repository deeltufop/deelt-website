/** CSV → matriz (aceita aspas, vírgulas e quebras de linha dentro de células). */
export function lerCsv(texto) {
  const linhas = [];
  let linha = [], celula = "", aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const ch = texto[i];
    if (aspas) {
      if (ch === '"' && texto[i + 1] === '"') { celula += '"'; i++; }
      else if (ch === '"') aspas = false;
      else celula += ch;
    } else if (ch === '"') aspas = true;
    else if (ch === ",") { linha.push(celula); celula = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && texto[i + 1] === "\n") i++;
      linha.push(celula); linhas.push(linha); linha = []; celula = "";
    } else celula += ch;
  }
  if (celula || linha.length) { linha.push(celula); linhas.push(linha); }
  return linhas.filter((l) => l.some((c) => c.trim() !== ""));
}

export function colunasAusentes(aba, cabecalho) {
  const nomes = cabecalho.map((coluna) => String(coluna ?? "").trim().toLowerCase());
  return aba.colunas.filter((coluna) => !coluna.cabecalhoOpcional && !nomes.includes(coluna.nome))
    .map((coluna) => coluna.nome);
}
