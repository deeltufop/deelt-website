// Conteúdo demonstrativo: substituir antes de publicar informações oficiais.
export const documentos = [
  { titulo: "Relatório de Infraestrutura do Laboratório", resumo: "Exemplo de levantamento dos equipamentos, bancadas e condições do espaço." },
  { titulo: "Normas de Funcionamento", resumo: "Exemplo de orientações para utilização, reserva e organização do laboratório." },
  { titulo: "Normas de Segurança", resumo: "Exemplo de cuidados com equipamentos, instalações e atividades práticas." },
  { titulo: "Termo de Ciência e Responsabilidade sobre as normas", resumo: "Exemplo de termo para registrar a ciência das normas por quem utiliza o laboratório." },
  { titulo: "Mapa de Riscos", resumo: "Exemplo de identificação dos riscos presentes no ambiente." }
];

export const equipe = [
  { titulo: "Professores", pessoas: [
    { nome: "Profa. Ana Exemplo", funcao: "Coordenação do laboratório", titulacao: "Doutora em Engenharia Elétrica" },
    { nome: "Prof. Bruno Exemplo", funcao: "Professor colaborador", titulacao: "Mestre em Engenharia Elétrica" }
  ] },
  { titulo: "Técnicos", pessoas: [
    { nome: "Carla Exemplo", funcao: "Apoio técnico", titulacao: "Técnica em Eletrônica" }
  ] },
  { titulo: "Monitores", pessoas: [
    { nome: "Diego Exemplo", funcao: "Monitor de Eletrônica Digital", titulacao: "Graduando em Engenharia Elétrica" },
    { nome: "Elisa Exemplo", funcao: "Monitora de Eletrônica Digital", titulacao: "Graduanda em Engenharia Elétrica" }
  ] }
];

// Horários inteiros, em uma semana ilustrativa recorrente, sem datas reais.
export const utilizacao = [
  { dia: 0, inicio: 8, fim: 10, titulo: "Eletrônica Digital I", detalhe: "Turma A · aula prática" },
  { dia: 0, inicio: 14, fim: 16, titulo: "Eletrônica Digital II", detalhe: "Turma B · aula prática" },
  { dia: 1, inicio: 10, fim: 12, titulo: "Circuitos Lógicos", detalhe: "Turma A · aula prática" },
  { dia: 1, inicio: 15, fim: 17, titulo: "Monitoria", detalhe: "Atendimento aos estudantes" },
  { dia: 2, inicio: 8, fim: 10, titulo: "Eletrônica Digital I", detalhe: "Turma B · aula prática" },
  { dia: 2, inicio: 13, fim: 15, titulo: "Projeto integrador", detalhe: "Atividade de grupo" },
  { dia: 3, inicio: 10, fim: 12, titulo: "Eletrônica Digital II", detalhe: "Turma A · aula prática" },
  { dia: 3, inicio: 15, fim: 17, titulo: "Monitoria", detalhe: "Atendimento aos estudantes" },
  { dia: 4, inicio: 14, fim: 16, titulo: "Circuitos Lógicos", detalhe: "Turma B · aula prática" }
];

export const monitoria = {
  selecao: "Exemplo: a seleção considera inscrição, análise do histórico e entrevista. Datas e edital ainda não foram definidos.",
  atendimentos: [
    { dia: "Terça-feira", horario: "15h às 17h", local: "Sala H304", responsavel: "Diego Exemplo" },
    { dia: "Quinta-feira", horario: "15h às 17h", local: "Sala H304", responsavel: "Elisa Exemplo" }
  ],
  solicitacao: "Exemplo: informe a disciplina, o assunto e sua disponibilidade no formulário de atendimento."
};
