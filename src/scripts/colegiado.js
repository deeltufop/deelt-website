/* Regras de apresentação dos dados do colegiado (integrantes, reuniões, atendimento). Sem DOM: testável no Node. */
import { FUNCOES, REPRESENTACOES, SETORES, TIPOS_DOCUMENTO } from "../config/planilha-colegiado.js";

const ordem = (lista, valor) => (lista.indexOf(valor) + 1) || lista.length + 1;

/** "Membro" que representa os estudantes ou os técnicos ganha o nome da representação. */
export const papelIntegrante = ({ funcao, representacao }) =>
  funcao !== "Membro" ? funcao
    : representacao === "Discente" ? "Representante discente"
    : representacao === "Técnico-administrativo" ? "Representante técnico-administrativo"
    : "Membro";

export const vigente = (l, hoje) => (!l.inicio || l.inicio <= hoje) && (!l.fim || l.fim >= hoje);

export const ordenarIntegrantes = (linhas) => [...linhas].sort((a, b) =>
  ordem(FUNCOES, a.funcao) - ordem(FUNCOES, b.funcao)
  || (ordem(REPRESENTACOES, a.representacao) > 3 ? ordem(REPRESENTACOES, a.representacao) : 0) - (ordem(REPRESENTACOES, b.representacao) > 3 ? ordem(REPRESENTACOES, b.representacao) : 0)
  || a.nome.localeCompare(b.nome, "pt-BR"));

export const ordenarDocumentos = (linhas) => [...linhas].sort((a, b) =>
  ordem(TIPOS_DOCUMENTO, a.tipo) - ordem(TIPOS_DOCUMENTO, b.tipo) || a.titulo.localeCompare(b.titulo, "pt-BR"));

/** "17:15" → "17h15"; "13:00" → "13h". */
export const horaCurta = (hora) => (hora ? hora.replace(/^0/, "").replace(":", "h").replace(/h00$/, "h") : "");

/** "132ª reunião ordinária" ou "Reunião extraordinária". */
export function tituloReuniao({ numero, tipo }) {
  const n = String(numero ?? "").match(/^\d+/)?.[0];
  return n ? `${n}ª reunião ${tipo.toLowerCase()}` : `Reunião ${tipo.toLowerCase()}`;
}

/** Linhas da aba atendimento → um registro por setor, com todos os dias dele. */
export function agruparAtendimento(linhas) {
  const setores = new Map();
  for (const l of linhas) {
    const s = setores.get(l.setor) ?? { setor: l.setor, responsavel: "", email: "", telefone: "", whatsapp: "", sala: "", horarios: [] };
    for (const campo of ["responsavel", "email", "telefone", "whatsapp", "sala"]) s[campo] ||= l[campo];
    if (l.dia && l.hora_inicio && l.hora_fim) s.horarios.push(`${l.dia}, ${horaCurta(l.hora_inicio)} às ${horaCurta(l.hora_fim)}`);
    setores.set(l.setor, s);
  }
  return [...setores.values()].sort((a, b) => ordem(SETORES, a.setor) - ordem(SETORES, b.setor));
}
