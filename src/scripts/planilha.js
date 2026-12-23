/*
 * Leitura da planilha ou da cópia gerada no deploy.
 * Fonte: Google Planilhas (se a fonte tiver googleSheetId)
 * ou os CSV locais de public/dados/.
 * São várias planilhas (departamento e colegiados): ver src/config/fontes.js.
 * Valida cada linha pelo esquema da fonte e descarta as inválidas.
 */
import { fontes, urlGoogle } from "../config/fontes.js";
import { colunasAusentes, lerCsv } from "./csv.js";
import { opcaoOficial, ajustarMaiusculas } from "./texto-planilha.js";
import { normalizarHora } from "./horarios.js";

const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
const cache = new Map();

const usandoGoogle = (fonte) => Boolean(fonte.googleSheetId);
const noDeploy = import.meta.env.PUBLIC_COPIA_PLANILHA === "true";
const usandoCopia = (fonte, aba) => noDeploy && usandoGoogle(fonte) && !fonte.aoVivo.includes(aba);

const csvLocal = (fonte, aba) => `${base}dados/${fonte.pasta}${aba}.csv`;
const csvCopia = (fonte, aba) => `${base}dados/copia/${fonte.pasta}${aba}.csv`;

function urlDaAba(fonte, aba) {
  if (usandoCopia(fonte, aba)) return csvCopia(fonte, aba);
  return usandoGoogle(fonte) ? urlGoogle(fonte.googleSheetId, aba) : csvLocal(fonte, aba);
}

function tratarResposta(fonte, aba, texto) {
  const matriz = lerCsv(texto);
  const faltando = colunasAusentes(fonte.abas[aba], matriz[0] ?? []);
  if (faltando.length) {
    throw new Error(`Colunas ausentes: ${faltando.join(", ")}`);
  }
  return tratar(fonte, aba, matriz);
}

async function buscarAba(fonte, aba, url) {
  const resposta = await fetch(url, { cache: "no-cache" });
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  return tratarResposta(fonte, aba, await resposta.text());
}

async function carregarDados(fonte, aba) {
  if (usandoCopia(fonte, aba) || !usandoGoogle(fonte)) return buscarAba(fonte, aba, urlDaAba(fonte, aba));
  try {
    return await buscarAba(fonte, aba, urlDaAba(fonte, aba));
  } catch (erro) {
    console.warn(`[planilha] Não foi possível ler "${aba}" do Google; usando a última cópia.`, erro);
    // No site publicado, a cópia do último deploy; no computador, o CSV do repositório.
    return buscarAba(fonte, aba, noDeploy ? csvCopia(fonte, aba) : csvLocal(fonte, aba));
  }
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

function tratar(fonte, aba, matriz) {
  const esquema = fonte.abas[aba];
  const [cabecalho = [], ...dados] = matriz;
  const nomes = cabecalho.map((c) => normalizar(c).toLowerCase());
  const linhas = [];
  dados.forEach((valores, i) => {
    const linha = { _linha: i + 2 };
    for (const col of esquema.colunas) {
      const bruto = normalizar(valores[nomes.indexOf(col.nome)]);
      linha[col.nome] = col.tipo === "data" ? paraIso(bruto)
        : col.hora ? (col.opcoes.includes(normalizarHora(bruto)) ? normalizarHora(bruto) : "")
        : col.tipo === "lista" ? opcaoOficial(bruto, col.opcoes)
        : col.semestre ? bruto.replace(",", ".")
        : col.ajustarMaiusculas ? ajustarMaiusculas(bruto)
        : bruto;
    }
    if (aba === "pessoas" && usandoCopia(fonte, aba) && linha.foto.startsWith("fotos/")) {
      linha.foto = `${base}dados/copia/${linha.foto}`;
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

/** Linhas válidas de uma aba (uma requisição por aba por página). "origem" = "deelt" ou o slug de um colegiado. */
export function carregarAba(aba, origem = "deelt") {
  const fonte = fontes[origem];
  if (!fonte?.abas[aba]) return Promise.reject(new Error(`Aba desconhecida: ${origem}/${aba}`));
  const chave = `${origem}/${aba}`;
  if (!cache.has(chave)) cache.set(chave, carregarDados(fonte, aba));
  return cache.get(chave);
}

export { sim };
