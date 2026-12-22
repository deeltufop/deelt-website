/*
 * Planilha "Base DEELT" — FONTE ÚNICA do esquema.
 * A mesma definição gera a planilha .xlsx (npm run planilha), os CSV de exemplo
 * em public/dados/ e é usada pelo site para ler e validar as linhas.
 *
 * Os NOMES das colunas são o contrato com o site: a ordem pode mudar, o nome não.
 */
import { origens, orgaos } from "./colegiados.js";
import { secoesCatalogo } from "./navegacao.js";
import { laboratorios } from "../data/laboratorios.js";
import { horasInicio, horasFim } from "../scripts/horarios.js";

/* Na aba funcoes, cada laboratório (com página própria) também é um órgão: a equipe dele vem daqui. */
export const orgaosLaboratorios = laboratorios.filter((l) => l.slug).map((l) => l.nome);

export const fontePlanilha = {
  /*
   * ID da planilha no Google (o trecho entre /d/ e /edit do endereço).
   * Se a aba não puder ser lida, o site usa o CSV local correspondente em public/dados/.
   * A planilha precisa estar compartilhada como "qualquer pessoa com o link pode ver".
   */
  googleSheetId: "1Yy8QwGOga-guXowU9tWV0mU1r-86lqqraDFgb5OQSHw"
};

export const abasAoVivo = ["reunioes"];

const SIM_NAO = ["sim", "não"];
export const DIAS_SEMANA = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

export const abas = {
  pessoas: {
    descricao: "Um registro por pessoa. Participações em colegiados, NDE etc. ficam na aba funcoes.",
    colunas: [
      { nome: "id", tipo: "texto", obrigatoria: true, nota: "Identificador único (sugestão: e-mail institucional)." },
      { nome: "nome", tipo: "texto", obrigatoria: true, ajustarMaiusculas: true },
      { nome: "vinculo", tipo: "lista", opcoes: ["Docente", "Técnico", "Discente", "Outro"], obrigatoria: true },
      { nome: "cargo", tipo: "texto", ajustarMaiusculas: true, nota: "Ex.: Professor Adjunto, Técnico de Laboratório." },
      { nome: "area", tipo: "texto", ajustarMaiusculas: true, nota: "Área de atuação." },
      { nome: "email", tipo: "texto" },
      { nome: "sala", tipo: "texto" },
      { nome: "lattes", tipo: "link" },
      { nome: "linkedin", tipo: "link", cabecalhoOpcional: true },
      { nome: "github", tipo: "link", cabecalhoOpcional: true },
      { nome: "site", tipo: "link", cabecalhoOpcional: true },
      { nome: "foto", tipo: "link", nota: "Link público da imagem ou link de compartilhamento do arquivo no Drive." },
      { nome: "ativo", tipo: "lista", opcoes: SIM_NAO, obrigatoria: true }
    ]
  },
  funcoes: {
    descricao: "Uma linha por participação. A pessoa sai da página sozinha quando 'fim' passa; o histórico fica.",
    colunas: [
      { nome: "pessoa", tipo: "referencia", referencia: "pessoas.id", obrigatoria: true },
      { nome: "orgao", tipo: "lista", opcoes: [...orgaos, ...orgaosLaboratorios], obrigatoria: true, nota: "Colegiado, NDE, chefia, secretaria ou o nome de um laboratório (equipe do laboratório)." },
      { nome: "funcao", tipo: "texto", obrigatoria: true, ajustarMaiusculas: true, nota: "Ex.: Presidente, Membro titular, Representante discente, Coordenador do laboratório, Técnico, Monitor." },
      { nome: "inicio", tipo: "data" },
      { nome: "fim", tipo: "data", nota: "Vazio = mandato em vigor." }
    ]
  },
  turmas: {
    descricao: "Aulas em cada laboratório: uma linha por dia de aula. Alimenta a grade semanal da aba 'Horários e monitoria'. A aula sai do site sozinha quando 'fim' passa.",
    colunas: [
      { nome: "laboratorio", tipo: "lista", opcoes: orgaosLaboratorios, obrigatoria: true, nota: "Nome do laboratório, igual ao da aba funcoes." },
      { nome: "disciplina", tipo: "texto", obrigatoria: true, ajustarMaiusculas: true, nota: "Ex.: ELT341 - Princípios de Eletrônica Digital." },
      { nome: "turma", tipo: "texto", ajustarMaiusculas: true, nota: "Ex.: Prática, Turma 31." },
      { nome: "professor", tipo: "referencia", referencia: "pessoas.id", cabecalhoOpcional: true, nota: "E-mail do professor (id da aba pessoas)." },
      { nome: "dia", tipo: "lista", opcoes: DIAS_SEMANA, obrigatoria: true },
      { nome: "hora_inicio", tipo: "lista", hora: true, opcoes: horasInicio, obrigatoria: true, nota: "Início da primeira aula (horários das faixas do ICEA). Formate a coluna como texto." },
      { nome: "hora_fim", tipo: "lista", hora: true, opcoes: horasFim, obrigatoria: true, nota: "Fim da última aula (horários das faixas do ICEA). Formate a coluna como texto." },
      { nome: "semestre", tipo: "texto", semestre: true, cabecalhoOpcional: true, nota: "Ex.: 2027.1 (formate a coluna como texto). Aparece no título da grade." },
      { nome: "inicio", tipo: "data" },
      { nome: "fim", tipo: "data", nota: "Último dia do semestre. Vazio = continua no site." }
    ]
  },
  monitorias: {
    descricao: "Horários de atendimento da monitoria nos laboratórios: uma linha por dia de atendimento. O horário sai do site sozinho quando 'fim' passa.",
    colunas: [
      { nome: "laboratorio", tipo: "lista", opcoes: orgaosLaboratorios, obrigatoria: true, nota: "Nome do laboratório, igual ao da aba funcoes." },
      { nome: "monitor", tipo: "referencia", referencia: "pessoas.id", obrigatoria: true, nota: "E-mail do monitor (id da aba pessoas)." },
      { nome: "disciplina", tipo: "texto", obrigatoria: true, ajustarMaiusculas: true, nota: "Ex.: ELT341 - Princípios de Eletrônica Digital." },
      { nome: "dia", tipo: "lista", opcoes: DIAS_SEMANA, obrigatoria: true },
      { nome: "hora_inicio", tipo: "lista", hora: true, opcoes: horasInicio, obrigatoria: true, nota: "Início da primeira aula (horários das faixas do ICEA). Formate a coluna como texto." },
      { nome: "hora_fim", tipo: "lista", hora: true, opcoes: horasFim, obrigatoria: true, nota: "Fim da última aula (horários das faixas do ICEA). Formate a coluna como texto." },
      { nome: "semestre", tipo: "texto", semestre: true, cabecalhoOpcional: true, nota: "Ex.: 2027.1 (formate a coluna como texto). Aparece no título da grade." },
      { nome: "local", tipo: "texto", nota: "Ex.: Sala H304." },
      { nome: "inicio", tipo: "data" },
      { nome: "fim", tipo: "data", nota: "Último dia do semestre. Vazio = continua no site." }
    ]
  },
  documentos: {
    descricao: "Documentos e formulários. A página Formulários mostra só tipo = Formulário.",
    colunas: [
      { nome: "publicar", tipo: "lista", opcoes: SIM_NAO, obrigatoria: true },
      { nome: "origem", tipo: "lista", opcoes: origens, obrigatoria: true },
      { nome: "tipo", tipo: "lista", opcoes: ["Formulário", "Resolução", "Norma", "Modelo", "Documento"], obrigatoria: true },
      { nome: "categoria", tipo: "texto", nota: "Igual a uma categoria da página Documentos do colegiado (ex.: TCC, Estágio)." },
      { nome: "titulo", tipo: "texto", obrigatoria: true },
      { nome: "descricao", tipo: "texto" },
      { nome: "link", tipo: "link", obrigatoria: true },
      { nome: "acesso", tipo: "lista", opcoes: ["Público", "Requer conta UFOP"] },
      { nome: "data", tipo: "data" }
    ]
  },
  reunioes: {
    descricao: "Calendário de reuniões e atas dos colegiados.",
    colunas: [
      { nome: "orgao", tipo: "lista", opcoes: orgaos, obrigatoria: true },
      { nome: "data", tipo: "data", obrigatoria: true },
      { nome: "hora", tipo: "texto" },
      { nome: "titulo", tipo: "texto", obrigatoria: true, nota: "Ex.: 5ª reunião ordinária." },
      { nome: "local", tipo: "texto" },
      { nome: "pauta", tipo: "link" },
      { nome: "ata", tipo: "link" }
    ]
  },
  catalogo: {
    descricao: "EM CONSTRUÇÃO — proposta de colunas para IC, grupos, publicações, editais, projetos e links.",
    colunas: [
      { nome: "publicar", tipo: "lista", opcoes: SIM_NAO, obrigatoria: true },
      { nome: "secao", tipo: "lista", opcoes: secoesCatalogo, obrigatoria: true },
      { nome: "titulo", tipo: "texto", obrigatoria: true },
      { nome: "descricao", tipo: "texto" },
      { nome: "responsavel", tipo: "texto" },
      { nome: "ano", tipo: "texto" },
      { nome: "prazo", tipo: "data", nota: "Para editais." },
      { nome: "link", tipo: "link" }
    ]
  }
};
