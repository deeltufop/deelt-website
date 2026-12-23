/*
 * Planilha "Base DEELT" — FONTE ÚNICA do esquema.
 * A mesma definição gera a planilha .xlsx (npm run planilha), os CSV de exemplo
 * em public/dados/ e é usada pelo site para ler e validar as linhas.
 *
 * Colegiados têm planilha própria: ver src/config/planilha-colegiado.js.
 *
 * Os NOMES das colunas são o contrato com o site: a ordem pode mudar, o nome não.
 */
import { orgaosDepartamento } from "./colegiados.js";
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

/* Abas lidas do Google ao abrir a página (as demais são copiadas a cada push). */
export const abasAoVivo = [];

const SIM_NAO = ["sim", "não"];
export const DIAS_SEMANA = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

export const abas = {
  pessoas: {
    descricao: "Um registro por pessoa. Chefia, secretaria e equipes de laboratório ficam na aba funcoes; colegiado e NDE, na planilha do colegiado.",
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
      { nome: "orgao", tipo: "lista", opcoes: [...orgaosDepartamento, ...orgaosLaboratorios], obrigatoria: true, nota: "Chefia, secretaria ou o nome de um laboratório (equipe do laboratório)." },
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
  }
};
