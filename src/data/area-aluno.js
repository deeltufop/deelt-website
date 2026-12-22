/*
 * Área do Aluno: ÍNDICE de links (decisão de 21/12, plano seção 8.2).
 * Cada informação mora num lugar só; aqui ficam só links para ela.
 * "interno" = caminho dentro do site; "href" = link externo.
 * Só é escrito aqui o que não tem outro lugar no site (dicas de estudo, sites sugeridos, contato do NACE).
 * Os atalhos do topo vêm de site.acessoRapido (componente AcessoRapido), não daqui.
 */
export const areaAlunoIntro = "Reunimos aqui os caminhos mais procurados pelos estudantes: orientação acadêmica, monitorias, assistência estudantil, apoio psicológico e materiais para estudar melhor. Cada link leva à página onde a informação é mantida.";

export const secoesAluno = [
  {
    id: "orientacao-academica",
    titulo: "Orientação acadêmica",
    texto: "Regras da graduação, prazos e documentos do curso.",
    links: [
      { rotulo: "Manual do aluno da UFOP", href: "https://www.prograd.ufop.br/sites/default/files/manual_do_aluno.pdf" },
      { rotulo: "Calendário acadêmico", interno: "area-do-aluno/calendario-academico/" },
      { rotulo: "Documentos do colegiado (TCC, estágio, atividades)", interno: "colegiados/coee/documentos/" },
      { rotulo: "Formulários do colegiado", interno: "colegiados/coee/formularios/" },
      { rotulo: "Matriz curricular interativa", interno: "ensino/graduacao/engenharia-eletrica/disciplinas/" }
    ]
  },
  {
    id: "monitorias-e-tutorias",
    titulo: "Monitorias e tutorias",
    texto: "Apoio de colegas nas disciplinas e nos laboratórios.",
    links: [
      { rotulo: "Monitoria nos laboratórios (aba Monitoria de cada laboratório)", interno: "departamento/infraestrutura/" },
      { rotulo: "Programa de monitoria da Prograd", href: "https://prograd.ufop.br/monitoria" },
      { rotulo: "Como ser monitor ou bolsista", interno: "ensino/graduacao/engenharia-eletrica/bolsas/" }
    ]
  },
  {
    id: "assistencia-estudantil",
    titulo: "Assistência estudantil (PRACE/NACE)",
    texto: "Auxílios, bolsas e atendimento ao estudante.",
    links: [
      { rotulo: "Site da PRACE", href: "http://www.prace.ufop.br/" },
      { rotulo: "Bolsas e auxílios da PRACE", href: "http://www.prace.ufop.br/assistencia-estudantil/bolsas-0" },
      { rotulo: "Bolsas na graduação", interno: "ensino/graduacao/engenharia-eletrica/bolsas/" }
    ],
    wip: "Contato do NACE veio do site do DECSI (mesmo campus); confirmar.",
    contato: { titulo: "NACE no ICEA", linhas: ["Sala 104, bloco C", "Atendimento das 13h às 18h", "(31) 3852-8709"], wip: true }
  },
  {
    id: "apoio-psicologico",
    titulo: "Apoio psicológico",
    texto: "Se estiver passando por um momento difícil, você não precisa lidar com isso sozinho. Procure o NACE, que faz o acolhimento dos estudantes no campus, ou converse com um professor de confiança.",
    links: [
      { rotulo: "Atendimento ao estudante na PRACE", href: "http://www.prace.ufop.br/" },
      { rotulo: "CVV: ligue 188 (gratuito, 24 horas)", href: "https://cvv.org.br/" }
    ]
  },
  {
    id: "aperfeicoando-aprendizagem",
    titulo: "Aperfeiçoando a aprendizagem",
    texto: "Pequenos hábitos que fazem diferença ao longo do curso.",
    dicas: [
      "Estude em blocos curtos e concentrados, com pausas entre eles (técnica Pomodoro).",
      "Refaça os exercícios sem olhar a resolução: é assim que se descobre o que ainda falta entender.",
      "Leve as dúvidas para o horário de atendimento do professor e para a monitoria.",
      "Estude em grupo para explicar a matéria aos colegas: ensinar é uma das melhores formas de aprender."
    ]
  },
  {
    id: "aplicativos-e-sites",
    titulo: "Aplicativos e sites sugeridos",
    texto: "Ferramentas gratuitas úteis para a Engenharia Elétrica.",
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
