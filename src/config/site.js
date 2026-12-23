/*
 * Dados institucionais — FONTE ÚNICA.
 * Cabeçalho, rodapé, página de contatos e metadados leem daqui.
 * Valores com "wip: true" ainda não foram confirmados (ver plan/plan.md).
 */
export const site = {
  sigla: "DEELT",
  nome: "Departamento de Engenharia Elétrica",
  instituto: "Instituto de Ciências Exatas e Aplicadas (ICEA)",
  universidade: "Universidade Federal de Ouro Preto",
  campus: "Campus João Monlevade",
  descricao: "Departamento de Engenharia Elétrica do ICEA/UFOP, em João Monlevade (MG).",

  endereco: {
    linhas: ["Rua 36, nº 115, Loanda", "João Monlevade – MG", "CEP 35931-008"],
    sala: { texto: "Bloco e sala da secretaria (a definir)", wip: true },
    mapaEmbed: "https://www.google.com/maps?q=ICEA+UFOP+Jo%C3%A3o+Monlevade&output=embed",
    mapaLink: "https://www.google.com/maps/search/?api=1&query=ICEA+UFOP+Jo%C3%A3o+Monlevade"
  },

  // E-mail institucional da chefia (Chefia e secretaria, Contatos).
  emailChefia: "chefia.deelt@ufop.edu.br",

  contato: {
    email: { texto: "secretaria.deelt@ufop.edu.br", href: "mailto:secretaria.deelt@ufop.edu.br" },
    telefone: { texto: "telefone (a definir)", wip: true },
    atendimento: { texto: "horário de atendimento (a definir)", wip: true }
  },

  // Barra preta do topo (wireframe "Início")
  linksTopo: [
    { rotulo: "Minha UFOP", href: "https://minha.ufop.br/" },
    { rotulo: "Meu ICEA", href: "https://login.icea.ufop.br/" }
  ],

  linksUteis: [
    { rotulo: "UFOP", href: "https://ufop.br/" },
    { rotulo: "ICEA", href: "https://icea.ufop.br/" },
    { rotulo: "Calendário acadêmico", href: "https://prograd.ufop.br/calendario-academico" }
  ],

  sugestoes: { texto: "Tem alguma sugestão de correção ou melhoria?", href: "", wip: true },

  /*
   * Acesso rápido do Início: UM bloco só (o wireframe tinha dois; foram unidos).
   * "interno" = caminho dentro do site; "href" = link externo.
   */
  acessoRapido: [
    { rotulo: "TCC", descricao: "Etapas, prazos e documentos", interno: "colegiados/coee/documentos/#tcc", icone: "tcc" },
    { rotulo: "Estágio", descricao: "Orientações e formulários", interno: "colegiados/coee/documentos/#estagio", icone: "estagio" },
    { rotulo: "Atividades complementares", descricao: "Registro de atividades", interno: "colegiados/coee/documentos/#atividades-extracurriculares", icone: "atividades" },
    { rotulo: "Matrizes curriculares", descricao: "Estrutura do curso", interno: "ensino/graduacao/engenharia-eletrica/disciplinas/", icone: "matriz" },
    { rotulo: "Formulários", descricao: "Todos os formulários do colegiado", interno: "colegiados/coee/formularios/", icone: "formularios" },
    { rotulo: "Manual do aluno", descricao: "Orientações da UFOP", href: "https://www.prograd.ufop.br/sites/default/files/manual_do_aluno.pdf", icone: "manual" },
    { rotulo: "Bolsas e auxílios", descricao: "Bolsas e assistência estudantil", interno: "ensino/graduacao/engenharia-eletrica/bolsas/", icone: "bolsas" },
    { rotulo: "Moodle", descricao: "Ambiente virtual", href: "", wip: true, icone: "moodle" },
    { rotulo: "Calendário acadêmico", descricao: "Datas do ano letivo (Prograd)", href: "https://prograd.ufop.br/calendario-academico", icone: "calendario" }
  ],

  // Painel de destaque do Início (no wireframe era o banner "Tecnólogos", que é só referência).
  destaque: {
    rotulo: "Destaque",
    titulo: "Engenharia Elétrica no ICEA",
    texto: "Formação em sistemas de energia, eletrônica, controle e automação, em João Monlevade.",
    interno: "ensino/graduacao/",
    rotuloLink: "Conheça o curso",
    wip: "Definir o que vai no destaque (banner fixo, campanha, notícia em destaque…)."
  },

  // Carrossel do Início: fotos dos laboratórios/ICEA. Vazio = mostra espaço reservado.
  carrossel: []
};
