/*
 * Leitura da planilha no navegador (sem rebuild).
 * Fonte: Google Planilhas (se fontePlanilha.googleSheetId estiver preenchido)
 * ou os CSV locais de public/dados/ (exemplos).
 * Valida cada linha pelo esquema de src/config/planilha.js e descarta as inválidas.
 */
import { abas, fontePlanilha } from "../config/planilha.js";

const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
const cache = new Map();

export const usandoGoogle = () => Boolean(fontePlanilha.googleSheetId);

function urlDaAba(aba) {
  if (usandoGoogle()) {
    return `https://docs.google.com/spreadsheets/d/${fontePlanilha.googleSheetId}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(aba)}`;
  }
  return `${base}dados/${aba}.csv`;
}

function tratarResposta(aba, texto) {
  const matriz = lerCsv(texto);
  const cabecalho = (matriz[0] ?? []).map((coluna) => normalizar(coluna).toLowerCase());
  const faltando = abas[aba].colunas
    .filter((coluna) => !coluna.cabecalhoOpcional && !cabecalho.includes(coluna.nome))
    .map((coluna) => coluna.nome);
  if (faltando.length) {
    throw new Error(`Colunas ausentes: ${faltando.join(", ")}`);
  }
  return tratar(aba, matriz);
}

async function buscarAba(aba, url) {
  const resposta = await fetch(url, { cache: "no-cache" });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  return tratarResposta(aba, await resposta.text());
}

async function carregarDados(aba) {
  if (!usandoGoogle()) return buscarAba(aba, urlDaAba(aba));
  try {
    return await buscarAba(aba, urlDaAba(aba));
  } catch (erro) {
    console.warn(`[planilha] Não foi possível ler "${aba}" do Google; usando o CSV local.`, erro);
    return buscarAba(aba, `${base}dados/${aba}.csv`);
  }
}

/** CSV → matriz (aceita aspas, vírgulas e quebras de linha dentro de células). */
function lerCsv(texto) {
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

/** "10/12/2026", "2026-12-10" → "2026-12-10" ("" se inválida). */
export function paraIso(valor) {
  const v = String(valor ?? "").trim();
  let m = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  m = v.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : "";
}

const normalizar = (s) => String(s ?? "").trim();
const sim = (v) => ["sim", "s", "true", "verdadeiro", "x"].includes(normalizar(v).toLowerCase());

function tratar(aba, matriz) {
  const esquema = abas[aba];
  const [cabecalho = [], ...dados] = matriz;
  const nomes = cabecalho.map((c) => normalizar(c).toLowerCase());
  const linhas = [];
  dados.forEach((valores, i) => {
    const linha = { _linha: i + 2 };
    for (const col of esquema.colunas) {
      const bruto = normalizar(valores[nomes.indexOf(col.nome)]);
      linha[col.nome] = col.tipo === "data" ? paraIso(bruto) : bruto;
    }
    const faltando = esquema.colunas.filter((c) => c.obrigatoria && !linha[c.nome]).map((c) => c.nome);
    if (faltando.length) {
      console.warn(`[planilha] aba "${aba}", linha ${linha._linha} ignorada: falta ${faltando.join(", ")}`);
      return;
    }
    if ("publicar" in linha && !sim(linha.publicar)) return;
    if ("ativo" in linha && !sim(linha.ativo)) return;
    linhas.push(linha);
  });
  return linhas;
}

/** Linhas válidas de uma aba (uma requisição por aba por página). */
export function carregarAba(aba) {
  if (!abas[aba]) return Promise.reject(new Error(`Aba desconhecida: ${aba}`));
  if (!cache.has(aba)) {
    cache.set(aba, carregarDados(aba));
  }
  return cache.get(aba);
}

export { sim };
