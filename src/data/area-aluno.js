/*
 * Área do Aluno: ÍNDICE de links (decisão de 21/12, plano seção 8.2).
 * Cada informação mora num lugar só; aqui ficam só links para ela.
 * "interno" = caminho dentro do site; "href" = link externo.
 * Só é escrito aqui o que não tem outro lugar no site (dicas de estudo, sites sugeridos, contato do NACE).
 * Os atalhos do topo vêm de site.acessoRapido (componente AcessoRapido), não daqui.
 * Três seções (22/12): Vida acadêmica, Apoio ao estudante, Estudo e ferramentas.
 */
export const areaAlunoIntro = "Reunimos aqui os caminhos mais procurados pelos estudantes: regras e prazos do curso, monitorias e bolsas, apoio ao estudante e materiais para estudar melhor. Cada link leva à página onde a informação é mantida.";

const calendarioPrograd = "https://prograd.ufop.br/calendario-academico";

export const secoesAluno = [
  {
    id: "vida-academica",
    titulo: "Vida acadêmica",
    texto: "Regras da graduação, prazos, documentos do curso, monitorias e bolsas.",
    links: [
      { rotulo: "Manual do aluno da UFOP", href: "https://www.prograd.ufop.br/sites/default/files/manual_do_aluno.pdf" },
      { rotulo: "Orientações gerais da Prograd para alunos e professores", href: "https://www.prograd.ufop.br/orientacoes-gerais-alunos-e-professores" },
      { rotulo: "Calendário acadêmico (Prograd)", href: calendarioPrograd },
      { rotulo: "Documentos do colegiado (TCC, estágio, atividades)", interno: "colegiados/coee/documentos/" },
      { rotulo: "Formulários do colegiado", interno: "colegiados/coee/formularios/" },
      { rotulo: "Contatos e atendimento do colegiado", interno: "colegiados/coee/atendimento/" },
      { rotulo: "Matriz curricular interativa", interno: "ensino/graduacao/engenharia-eletrica/disciplinas/" },
      { rotulo: "Horários de aulas e monitoria nos laboratórios", interno: "departamento/horarios-laboratorios/" },
      { rotulo: "Programa de monitoria da Prograd", href: "https://prograd.ufop.br/monitoria" },
      { rotulo: "Bolsas na graduação", interno: "ensino/graduacao/engenharia-eletrica/bolsas/" },
      { rotulo: "Regimento Geral da UFOP (PDF)", href: "https://ufop.br/sites/default/files/cuni1959_alterada_3.docx.pdf" },
      { rotulo: "Estatuto da UFOP (PDF)", href: "https://ufop.br/sites/default/files/cuni1868_alterada3.pdf" }
    ]
  },
  {
    id: "apoio-ao-estudante",
    titulo: "Apoio ao estudante",
    texto: "Auxílios, assistência estudantil e acolhimento. Se estiver passando por um momento difícil, você não precisa lidar com isso sozinho: procure o NACE ou converse com um professor de confiança.",
    links: [
      { rotulo: "Site da PRACE", href: "http://www.prace.ufop.br/" },
      { rotulo: "Bolsas e auxílios da PRACE", href: "http://www.prace.ufop.br/assistencia-estudantil/bolsas-0" },
      { rotulo: "CVV: ligue 188 (gratuito, 24 horas)", href: "https://cvv.org.br/" }
    ],
    contato: { titulo: "NACE no ICEA", linhas: ["Sala 104, bloco C", "Atendimento das 13h às 18h", "(31) 3852-8709"] }
  },
  {
    id: "estudo-e-ferramentas",
    titulo: "Estudo e ferramentas",
    texto: "Pequenos hábitos que fazem diferença ao longo do curso e ferramentas gratuitas úteis para a Engenharia Elétrica.",
    dicas: [
      "Estude em blocos curtos e concentrados, com pausas entre eles (técnica Pomodoro).",
      "Refaça os exercícios sem olhar a resolução: é assim que se descobre o que ainda falta entender.",
      "Leve as dúvidas para o horário de atendimento do professor e para a monitoria.",
      "Estude em grupo para explicar a matéria aos colegas: ensinar é uma das melhores formas de aprender."
    ],
    links: [
      { rotulo: "Khan Academy: matemática e física", href: "https://pt.khanacademy.org/" },
      { rotulo: "MIT OpenCourseWare: cursos abertos", href: "https://ocw.mit.edu/" },
      { rotulo: "Falstad: simulador de circuitos no navegador", href: "https://www.falstad.com/circuit/" },
      { rotulo: "GeoGebra: gráficos e cálculo", href: "https://www.geogebra.org/" },
      { rotulo: "GNU Octave: alternativa livre ao MATLAB", href: "https://octave.org/" },
      { rotulo: "Wolfram Alpha: cálculo simbólico", href: "https://www.wolframalpha.com/" }
    ]
  }
];
