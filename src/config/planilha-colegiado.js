/*
 * Planilha de um COLEGIADO — FONTE ÚNICA do esquema (a mesma para todos os colegiados).
 * Cada colegiado tem a sua planilha, preenchida pela secretaria dele; onde ela está fica no
 * campo "planilha" de src/config/colegiados.js.
 *
 * Os NOMES das colunas são o contrato com o site: a ordem pode mudar, o nome não.
 */
const SIM_NAO = ["sim", "não"];
const DIAS = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira"];
// Horários de 15 em 15 minutos, das 7:00 às 22:45.
const HORAS = Array.from({ length: 16 * 4 }, (_, i) => `${String(7 + Math.floor(i / 4)).padStart(2, "0")}:${String((i % 4) * 15).padStart(2, "0")}`);

/* A ordem aqui é a ordem em que aparecem no site. */
export const FUNCOES = ["Coordenador(a)", "Vice-coordenador(a)", "Presidente", "Membro"];
export const REPRESENTACOES = ["DEELT", "DECEA", "DECSI", "Técnico-administrativo", "Discente"];
export const TIPOS_DOCUMENTO = ["Resolução", "Formulário", "Modelo", "Tutorial", "Documento"];
export const SETORES = ["Secretaria do Colegiado e NDE", "Coordenação do curso", "Coordenação de estágio", "Seção de Ensino do ICEA"];
export const SITUACOES = ["Confirmada", "Adiada", "Cancelada", "Não realizada"];

/** Abas da planilha de um colegiado. Órgãos e assuntos saem do registro dele em colegiados.js. */
export const abasDoColegiado = (c) => {
  const orgaos = c.orgaosIntegrantes.map((o) => o.orgao);
  return {
    integrantes: { colunas: [
      { nome: "orgao", tipo: "lista", opcoes: orgaos, obrigatoria: true },
      { nome: "nome", tipo: "texto", obrigatoria: true, ajustarMaiusculas: true },
      { nome: "funcao", tipo: "lista", opcoes: FUNCOES, obrigatoria: true },
      { nome: "representacao", tipo: "lista", opcoes: REPRESENTACOES, obrigatoria: true },
      { nome: "inicio", tipo: "data", obrigatoria: true },
      { nome: "fim", tipo: "data", obrigatoria: true },
      { nome: "email", tipo: "texto" }
    ] },
    reunioes: { colunas: [
      { nome: "orgao", tipo: "lista", opcoes: orgaos, obrigatoria: true },
      { nome: "data", tipo: "data", obrigatoria: true },
      { nome: "hora", tipo: "lista", hora: true, opcoes: HORAS },
      { nome: "tipo", tipo: "lista", opcoes: ["Ordinária", "Extraordinária"], obrigatoria: true },
      { nome: "numero", tipo: "texto" },
      { nome: "formato", tipo: "lista", opcoes: ["Remota", "Presencial", "Híbrida"] },
      { nome: "situacao", tipo: "lista", opcoes: SITUACOES },
      { nome: "pauta", tipo: "link" },
      { nome: "ata", tipo: "link" }
    ] },
    documentos: { colunas: [
      { nome: "publicar", tipo: "lista", opcoes: SIM_NAO, obrigatoria: true },
      { nome: "assunto", tipo: "lista", opcoes: c.categoriasDocumentos.map((cat) => cat.rotulo), obrigatoria: true },
      { nome: "tipo", tipo: "lista", opcoes: TIPOS_DOCUMENTO, obrigatoria: true },
      { nome: "titulo", tipo: "texto", obrigatoria: true },
      { nome: "link", tipo: "link", obrigatoria: true },
      { nome: "acesso", tipo: "lista", opcoes: ["Público", "Requer conta UFOP"], obrigatoria: true },
      { nome: "descricao", tipo: "texto" }
    ] },
    atendimento: { colunas: [
      { nome: "setor", tipo: "lista", opcoes: SETORES, obrigatoria: true },
      { nome: "responsavel", tipo: "texto", ajustarMaiusculas: true },
      { nome: "email", tipo: "texto" },
      { nome: "telefone", tipo: "texto" },
      { nome: "whatsapp", tipo: "texto" },
      { nome: "sala", tipo: "texto" },
      { nome: "dia", tipo: "lista", opcoes: DIAS },
      { nome: "hora_inicio", tipo: "lista", hora: true, opcoes: HORAS },
      { nome: "hora_fim", tipo: "lista", hora: true, opcoes: HORAS }
    ] }
  };
};
