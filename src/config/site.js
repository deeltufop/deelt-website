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

  // Maquete 3D do ICEA (projeto à parte). "interno" = arquivo em public/; quando ela tiver endereço próprio,
  // troque por href: "https://…/dist/icea3d.js" e apague a cópia em public/maquete/.
  maquete: { interno: "maquete/icea3d.js" },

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
    { rotulo: "Moodle", descricao: "Ambiente virtual", href: "https://moodlepresencial.ufop.br/", icone: "moodle" },
    { rotulo: "Calendário acadêmico", descricao: "Datas do ano letivo (Prograd)", href: "https://prograd.ufop.br/calendario-academico", icone: "calendario" }
  ],

  // Painel de destaque do Início: por enquanto, os cursos superiores de tecnologia (lista vem de src/config/cursos.js).
  // Arte própria a definir depois.
  destaque: {
    rotulo: "Novos cursos no ICEA",
    titulo: "Cursos superiores de tecnologia",
    texto: "Públicos, gratuitos e presenciais, com diploma de nível superior em 3 anos e muita prática em laboratório.",
    interno: "ensino/graduacao/",
    rotuloLink: "Conheça os cursos"
  },

  // Carrossel do Início: fotos do ICEA em src/assets/icea/ (a subpasta nao-usar fica de fora).
  // posicao = ponto da foto que fica no centro do corte (CSS object-position), para o enquadramento no celular.
  carrossel: [
    { arquivo: "IA-ICEA-004.png", alt: "Vista aérea do campus do ICEA, em João Monlevade", posicao: "50% 55%" },
    { arquivo: "IA-ICEA-001.png", alt: "Prédio do ICEA com o bloco circular", posicao: "60% 55%" },
    { arquivo: "IA-ICEA-002.png", alt: "Passarela entre os blocos do ICEA, com palmeiras", posicao: "50% 60%" },
    { arquivo: "IA-ICEA-006.png", alt: "Entrada envidraçada de um dos blocos do ICEA", posicao: "45% 55%" },
    { arquivo: "IA-ICEA-008.png", alt: "Rua interna do campus ao pôr do sol", posicao: "60% 60%" },
    { arquivo: "IA-ICEA-007.png", alt: "Pátio interno do ICEA ao anoitecer, com a cidade ao fundo", posicao: "50% 62%" },
    { arquivo: "ICEA-003.webp", alt: "Vista aérea dos prédios do ICEA e da serra", posicao: "40% 60%" },
    { arquivo: "IA-ICEA-005.png", alt: "Vista aérea panorâmica dos blocos do ICEA", posicao: "55% 50%" },
    { arquivo: "ICEA-009.webp", alt: "Área de convivência com mesas, entre os blocos", posicao: "40% 65%" },
    { arquivo: "ICEA-010.webp", alt: "Corredor coberto ao lado do pátio", posicao: "50% 60%" },
    { arquivo: "ICEA-011.webp", alt: "Rampa de acesso a um dos blocos do ICEA ao entardecer", posicao: "55% 60%" }
  ]
};
