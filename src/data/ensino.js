/*
 * Conteúdo ESTÁTICO de Ensino (textos das abas de Engenharia Elétrica e da Pós-graduação).
 * Os dados de cada curso ficam em src/config/cursos.js.
 * Informação técnica (TCC, estágio, ênfase…) NÃO fica aqui: as respostas levam ao colegiado.
 */
import { acervoDisciplinas, matrizInterativa } from "../config/cursos.js";

const documentosCoee = "colegiados/coee/documentos/";

export const graduacaoIntro = "O DEELT oferece o curso de Engenharia Elétrica e quatro cursos superiores de tecnologia, todos públicos, gratuitos e presenciais, no campus de João Monlevade.";

/* Engenharia Elétrica › Disciplinas e ênfase */
export const disciplinasEE = {
  texto: [
    "O curso é organizado em disciplinas obrigatórias, que formam a base comum, e disciplinas eletivas, que permitem aprofundar a formação. A ênfase é opcional: quem quiser se especializar concentra as eletivas e o TCC em Sistemas de Controle, Sistemas Elétricos de Potência ou Sistemas de Telecomunicações.",
    "A matriz curricular interativa mostra todas as disciplinas por período, com pré-requisitos e correquisitos, e permite simular quanto falta para concluir o curso."
  ],
  recursos: [
    { titulo: "Matriz curricular interativa", texto: "Disciplinas por período, pré-requisitos e simulador de integralização.", href: matrizInterativa, rotuloLink: "Abrir a matriz" },
    { titulo: "Programas das disciplinas", texto: "Ementas e conteúdos programáticos de cada disciplina.", href: acervoDisciplinas, rotuloLink: "Acervo de programas" },
    { titulo: "Concessão de ênfase", texto: "Requisitos e solicitação de registro da ênfase ficam no colegiado.", interno: `${documentosCoee}#enfase`, rotuloLink: "Ver no COEE" },
    { titulo: "Projeto Pedagógico do Curso (PPC)", texto: "Objetivos, perfil do egresso e diretrizes de formação.", href: "", rotuloLink: "", wip: "Link do PPC vigente a definir." }
  ]
};

/* Engenharia Elétrica › Avaliação do curso
 * Fontes: PPC 2023 (Enade 2014 e 2019, CPC 2019, portarias); notícia da UFOP sobre o Enade 2023;
 * notícia da UFOP de 24/10/2023 sobre o Guia da Faculdade (Estadão/Quero Educação). */
export const avaliacaoEE = {
  indicadores: [
    { valor: "4", rotulo: "Conceito Enade", detalhe: "Edição 2023", href: "https://enade.inep.gov.br/enade/#!/relatorioIES", rotuloLink: "Relatórios do Enade" },
    { valor: "4", rotulo: "Conceito Preliminar de Curso (CPC)", detalhe: "Avaliação de 2019", href: "http://emec.mec.gov.br/emec/consulta-cadastro/detalhamento/d96957f455f6405d14c6542552b0f6eb/Ng==/9f1aa921d96ca1df24a34474cc171f61/ODQ=", rotuloLink: "Ver no e-MEC" },
    { valor: "4★", rotulo: "Guia da Faculdade", detalhe: "Edição 2023 (Estadão e Quero Educação)", href: "https://ufop.br/noticias/ensino/cursos-da-ufop-recebem-cinco-estrelas-no-guia-da-faculdade", rotuloLink: "Ver notícia da UFOP" }
  ],
  historicoEnade: [
    { ano: "2014", conceito: 4, nota: "primeiro Enade do curso" },
    { ano: "2019", conceito: 3 },
    { ano: "2023", conceito: 4 }
  ],
  reconhecimento: "Curso reconhecido pela Portaria MEC nº 181, de 12 de maio de 2016, com reconhecimento renovado pela Portaria nº 111, de 4 de fevereiro de 2021.",
  explicacao: [
    { titulo: "Enade", texto: "Exame Nacional de Desempenho dos Estudantes, aplicado aos concluintes. O conceito do curso vai de 1 a 5." },
    { titulo: "Conceito Preliminar de Curso (CPC)", texto: "Indicador do MEC, de 1 a 5, que combina o Enade com informações sobre corpo docente, infraestrutura e recursos didático-pedagógicos." },
    { titulo: "Guia da Faculdade", texto: "Avaliação anual feita por professores e coordenadores de todo o país, que atribui de 3 a 5 estrelas aos cursos mais bem avaliados." }
  ],
  links: [
    { rotulo: "Consulta de cursos no e-MEC", href: "http://emec.mec.gov.br/" },
    { rotulo: "Relatórios do Inep", href: "http://inep.gov.br/web/guest/relatorios" }
  ],
  wip: ""
};

/* Engenharia Elétrica › Bolsas (fonte: deelt.ufop.br/bolsas-na-graduação). Valem para todos os cursos. */
export const bolsas = [
  { titulo: "Iniciação científica", quem: "PROPP · editais semestrais", texto: "Estimula o estudante a fazer pesquisa sob orientação de um professor. Procure um docente da área de interesse, que submete o projeto no edital.", href: "https://www.propp.ufop.br/pesquisa/iniciacao-cientifica", interno: "pesquisa/iniciacao-cientifica/" },
  { titulo: "Extensão", quem: "PROEX · edital anual", texto: "Aproxima a universidade da sociedade. O professor responsável submete o projeto e seleciona os bolsistas.", interno: "extensao/projetos/" },
  { titulo: "Monitoria", quem: "PROGRAD · editais semestrais", texto: "O monitor apoia os colegas em uma disciplina, ajudando a esclarecer conteúdos e superar dificuldades. O professor da disciplina submete o projeto.", href: "https://prograd.ufop.br/monitoria" },
  { titulo: "Pró-Ativa", quem: "PROGRAD · edital anual", texto: "Projetos de melhoria do ensino de graduação, com cooperação entre estudantes e professores e novas práticas pedagógicas.", href: "https://prograd.ufop.br/pro-ativa" },
  { titulo: "Bolsas institucionais", quem: "Diversos setores da UFOP", texto: "Vagas ligadas a metas do Plano de Desenvolvimento Institucional, divulgadas no portal da UFOP.", href: "https://ufop.br/" },
  { titulo: "Assistência estudantil", quem: "PRACE", texto: "Bolsa alimentação e outros auxílios, com análise socioeconômica nos períodos divulgados pela PRACE.", href: "http://www.prace.ufop.br/assistencia-estudantil/bolsas-0" }
];

/* Engenharia Elétrica › Perguntas frequentes. Respostas curtas; o detalhe técnico fica no colegiado. */
export const perguntasEE = [
  { pergunta: "Onde vejo as disciplinas e os pré-requisitos?", resposta: "Na matriz curricular interativa, que mostra as disciplinas por período, os pré-requisitos e quanto falta para você concluir o curso.", href: matrizInterativa, rotuloLink: "Abrir a matriz" },
  { pergunta: "Sou obrigado a escolher uma ênfase?", resposta: "Não. A ênfase é opcional. Quem quiser uma das três ênfases concentra as eletivas e o TCC na área; os requisitos e a solicitação estão nos documentos do colegiado.", interno: `${documentosCoee}#enfase`, rotuloLink: "Concessão de ênfase no COEE" },
  { pergunta: "Quando posso fazer estágio e como formalizo?", resposta: "As regras, os documentos e o passo a passo do estágio ficam no colegiado.", interno: `${documentosCoee}#estagio`, rotuloLink: "Estágio no COEE" },
  { pergunta: "Como funciona o TCC?", resposta: "Etapas, prazos, matrícula e documentos do Trabalho de Conclusão de Curso estão nos documentos do colegiado.", interno: `${documentosCoee}#tcc`, rotuloLink: "TCC no COEE" },
  { pergunta: "Como registro atividades extracurriculares?", resposta: "Guarde certificados ou declarações com período e carga horária e siga as orientações do colegiado.", interno: `${documentosCoee}#atividades-extracurriculares`, rotuloLink: "Atividades no COEE" },
  { pergunta: "Cursei uma disciplina em outro curso ou instituição. Posso aproveitar?", resposta: "Sim, mediante análise de equivalência. O pedido e os documentos necessários estão no colegiado.", interno: `${documentosCoee}#aproveitamento`, rotuloLink: "Aproveitamento no COEE" },
  { pergunta: "Existem bolsas para estudantes do curso?", resposta: "Sim: iniciação científica, extensão, monitoria, Pró-Ativa, bolsas institucionais e assistência estudantil.", interno: "ensino/graduacao/engenharia-eletrica/bolsas/", rotuloLink: "Ver bolsas" },
  { pergunta: "Onde vejo os horários de aula e as salas?", resposta: "Os horários ficam no sistema de horários da UFOP, e as salas, no mapa do ICEA.", href: "https://zeppelin10.ufop.br/HorarioAulas/", rotuloLink: "Horários de aula" },
  { pergunta: "Com quem falo sobre questões do curso?", resposta: "Com o Colegiado do Curso de Engenharia Elétrica (COEE). Os integrantes e as datas de reunião estão na página do colegiado.", interno: "colegiados/coee/integrantes/", rotuloLink: "Integrantes do COEE" }
];

/* Ensino › Pós-graduação (fonte: ppgee.ufop.br) */
export const posGraduacao = {
  nome: "Programa de Pós-Graduação em Engenharia Elétrica (PPGEE)",
  texto: [
    "O Programa de Pós-Graduação em Engenharia Elétrica é uma parceria entre a UFOP e a Universidade Federal de Itajubá (UNIFEI), com sede no ICEA, em João Monlevade.",
    "O programa reúne pesquisas em duas áreas e recebe estudantes por processo seletivo semestral. Também é possível cursar disciplinas isoladas."
  ],
  areas: ["Sistemas e Controle", "Smart Grids e Energia Renovável"],
  href: "https://www.ppgee.ufop.br",
  wip: "Confirmar níveis oferecidos (mestrado e/ou doutorado) e descrição das áreas."
};
