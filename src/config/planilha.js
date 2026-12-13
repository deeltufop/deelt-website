/*
 * Planilha "Base DEELT" — FONTE ÚNICA do esquema.
 * A mesma definição gera a planilha .xlsx (npm run planilha), os CSV de exemplo
 * em public/dados/ e é usada pelo site para ler e validar as linhas.
 *
 * Os NOMES das colunas são o contrato com o site: a ordem pode mudar, o nome não.
 */
import { origens, orgaos } from "./colegiados.js";
import { secoesCatalogo } from "./navegacao.js";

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

export const abas = {
  pessoas: {
    descricao: "Um registro por pessoa. Participações em colegiados, NDE etc. ficam na aba funcoes.",
    colunas: [
      { nome: "id", tipo: "texto", obrigatoria: true, nota: "Identificador único (sugestão: e-mail institucional)." },
      { nome: "nome", tipo: "texto", obrigatoria: true },
      { nome: "vinculo", tipo: "lista", opcoes: ["Docente", "Técnico", "Discente", "Outro"], obrigatoria: true },
      { nome: "cargo", tipo: "texto", nota: "Ex.: Professor Adjunto, Técnico de Laboratório." },
      { nome: "area", tipo: "texto", nota: "Área de atuação." },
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
      { nome: "orgao", tipo: "lista", opcoes: orgaos, obrigatoria: true },
      { nome: "funcao", tipo: "texto", obrigatoria: true, nota: "Ex.: Presidente, Membro titular, Representante discente." },
      { nome: "inicio", tipo: "data" },
      { nome: "fim", tipo: "data", nota: "Vazio = mandato em vigor." }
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
