import { slug } from "./formatos.js";
import { origens } from "../config/colegiados.js";

const normalizar = (valor) => String(valor ?? "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const chaveNormalizada = (valor) => normalizar(valor).replace(/[\s-]+/g, "_");
const sinonimos = {
  data_da_noticia: "data", data_de_publicacao: "data", data_publicacao: "data",
  data_de_inicio: "data_inicio", inicio: "data_inicio",
  data_de_fim: "data_fim", data_de_termino: "data_fim", data_termino: "data_fim", fim: "data_fim",
  expiracao: "data_expiracao", data_de_expiracao: "data_expiracao",
  link_de_inscricao: "link_inscricao"
};
const meses = ["janeiro", "fevereiro", "marco", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

export function dataPublicacao(valor) {
  if (valor instanceof Date) return Number.isNaN(valor.getTime()) ? "" : valor.toISOString().slice(0, 10);
  const texto = normalizar(valor);
  let ano, mes, dia;
  let match = texto.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match) [, ano, mes, dia] = match;
  else if ((match = texto.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/))) [, dia, mes, ano] = match;
  else if ((match = texto.match(/^(\d{1,2})\s+de\s+([a-z]+)\s+de\s+(\d{4})$/))) {
    dia = match[1]; mes = String(meses.indexOf(match[2]) + 1); ano = match[3];
  } else return "";
  const iso = `${ano}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;
  const data = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(data.getTime()) && data.toISOString().slice(0, 10) === iso ? iso : "";
}

function simNao(valor) {
  const texto = normalizar(valor);
  if (["sim", "s", "true", "1", "x", "yes"].includes(texto)) return "sim";
  if (["nao", "n", "false", "0", "no"].includes(texto)) return "não";
  return "";
}

export function validarPublicacao(tipo, arquivo, dados, ids, avisar = console.warn) {
  const erro = (mensagem) => { throw new Error(mensagem); };
  const aviso = (mensagem) => avisar(`[publicações] ${arquivo}: ${mensagem}`);
  const meta = {};
  for (const [chave, valor] of Object.entries(dados ?? {})) {
    const nome = chaveNormalizada(chave);
    const campo = sinonimos[nome] || nome;
    if (Object.hasOwn(meta, campo)) erro(`campo duplicado: ${campo}.`);
    meta[campo] = valor;
  }
  const publicar = simNao(meta.publicar);
  if (!publicar) erro('campo publicar ausente ou inválido; use "sim" ou "não".');
  if (publicar === "não") return null;
  meta.publicar = publicar;
  for (const campo of ["titulo", "origem"]) {
    if (typeof meta[campo] !== "string" || !meta[campo].trim()) erro(`campo obrigatório ausente ou inválido: ${campo}.`);
    meta[campo] = meta[campo].trim();
  }
  const origem = origens.find((o) => normalizar(o) === normalizar(meta.origem));
  if (!origem) erro(`origem inválida; opções: ${origens.join(", ")}.`);
  meta.origem = origem;
  for (const campoData of tipo === "noticias" ? ["data"] : ["data", "data_inicio"]) {
    meta[campoData] = dataPublicacao(meta[campoData]);
    if (!meta[campoData]) erro(`${campoData} ausente ou inválida; use DD/MM/AAAA ou AAAA-MM-DD.`);
  }
  if (tipo === "noticias" && meta.data_expiracao != null && String(meta.data_expiracao).trim() !== "") {
    meta.data_expiracao = dataPublicacao(meta.data_expiracao);
    if (!meta.data_expiracao || meta.data_expiracao < meta.data) erro("data_expiracao inválida ou anterior à data de publicação.");
  } else if (tipo === "noticias") meta.data_expiracao = "";
  if (tipo === "eventos" && meta.data_fim != null && String(meta.data_fim).trim() !== "") {
    meta.data_fim = dataPublicacao(meta.data_fim);
    if (!meta.data_fim || meta.data_fim < meta.data_inicio) erro("data_fim inválida ou anterior à data_inicio.");
  } else if (tipo === "eventos") meta.data_fim = "";
  for (const campo of ["resumo", "autor", "horario", "local", "link_inscricao"]) {
    if (meta[campo] == null) meta[campo] = "";
    else if (["string", "number"].includes(typeof meta[campo])) meta[campo] = String(meta[campo]).trim();
    else { aviso(`${campo} inválido; campo ignorado.`); meta[campo] = ""; }
  }
  if (meta.destaque != null && String(meta.destaque).trim() !== "") {
    const destaque = simNao(meta.destaque);
    if (!destaque) aviso('destaque inválido; tratado como "não".');
    meta.destaque = destaque || "não";
  } else meta.destaque = "não";
  if (meta.link_inscricao) {
    try {
      const url = new URL(meta.link_inscricao);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error("Protocolo não permitido.");
    } catch { aviso("link_inscricao inválido; link ignorado."); meta.link_inscricao = ""; }
  }
  const nome = arquivo.split("/").pop().replace(/\.md$/, "");
  const id = slug(nome);
  if (!id || ids.has(id)) erro(`nome de arquivo inválido ou duplicado: ${nome}.`);
  ids.add(id);
  return { id, meta };
}
