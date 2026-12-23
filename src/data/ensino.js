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
  // Texto da aba, em linguagem de conversa (fonte: PPC 2023). A escada vem depois, no fim da página.
  secoes: [
    { titulo: "Como o curso é organizado", paragrafos: [
      "O curso tem dez semestres. A maior parte da carga horária está nas disciplinas obrigatórias, que todo estudante cursa, e uma parte menor fica para as eletivas, que cada um escolhe conforme o seu interesse.",
      "Os primeiros semestres constroem a base: cálculo, física, programação e os fundamentos de circuitos e eletrônica. Mas o curso não começa só com teoria. Desde o primeiro período já há disciplinas da Engenharia Elétrica e aulas práticas de laboratório, para que o estudante veja logo a aplicação do que está aprendendo."
    ] },
    { titulo: "Eletivas e ênfases", paragrafos: [
      "Entre o 7º e o 9º períodos, o estudante escolhe cinco disciplinas eletivas. A cada semestre são oferecidas doze, quatro em cada uma das áreas: Sistemas de Controle, Sistemas Elétricos de Potência e Sistemas de Telecomunicações. Algumas são tópicos especiais, com conteúdo atualizado a cada oferta.",
      "Quem concentra as eletivas e o TCC numa mesma área pode solicitar a concessão da ênfase. Quem prefere variar também pode: a ênfase é opcional.",
      "O 9º e o 10º períodos são mais leves, para abrir espaço para o estágio, as visitas técnicas e as eletivas."
    ] },
    { titulo: "Para além das disciplinas", paragrafos: [
      "A formação também acontece fora da sala de aula: iniciação científica, projetos de extensão, monitoria, empresa júnior e equipes de competição. O curso ainda mantém convênios de mobilidade com universidades no Brasil e no exterior, inclusive com possibilidade de duplo diploma."
    ] }
  ],
  // Vitrine da matriz curricular interativa (aparece logo depois de "Como o curso é organizado").
  matriz: {
    titulo: "Explore a matriz curricular interativa",
    texto: "Em vez de um PDF cheio de códigos, o curso tem um mapa interativo de todas as disciplinas, feito pelo próprio departamento.",
    recursos: [
      { titulo: "Siga o caminho", texto: "Clique numa disciplina e veja em laranja o que é preciso ter cursado antes e, em roxo, o que ela libera depois." },
      { titulo: "Simule a formatura", texto: "Marque o que você já cursou e descubra quantas horas faltam para se formar." },
      { titulo: "Em qualquer tela", texto: "Funciona no computador e no celular, sem instalar nada." }
    ],
    telas: [
      { id: "exploracao", rotulo: "Modo exploração", imagem: "matriz-exploracao.jpg", alt: "Matriz interativa no modo exploração, com os pré-requisitos de uma disciplina destacados em laranja e as disciplinas que ela libera em roxo" },
      { id: "simulador", rotulo: "Simulador", imagem: "matriz-simulador.jpg", alt: "Matriz interativa no simulador de integralização, com as disciplinas concluídas marcadas e a carga horária cursada" }
    ],
    href: matrizInterativa
  },
  escadaIntro: "Para dar uma ideia do caminho, agrupamos os principais temas do curso em cinco degraus, do básico ao avançado. Não é a lista completa de disciplinas, que está na matriz curricular, mas mostra como uma etapa prepara a seguinte.",
  texto: [
    "O curso é organizado em disciplinas obrigatórias, que formam a base comum, e disciplinas eletivas, que permitem aprofundar a formação. A ênfase é opcional: quem quiser se especializar concentra as eletivas e o TCC em Sistemas de Controle, Sistemas Elétricos de Potência ou Sistemas de Telecomunicações.",
    "A matriz curricular interativa mostra todas as disciplinas por período, com pré-requisitos e correquisitos, e permite simular quanto falta para concluir o curso."
  ],
  recursos: [
    { titulo: "Matriz curricular interativa", texto: "Disciplinas por período, pré-requisitos e simulador de integralização.", href: matrizInterativa, rotuloLink: "Abrir a matriz" },
    { titulo: "Programas das disciplinas", texto: "Ementas e conteúdos programáticos de cada disciplina.", href: acervoDisciplinas, rotuloLink: "Acervo de programas" },
    { titulo: "Concessão de ênfase", texto: "Requisitos e solicitação de registro da ênfase ficam no colegiado.", interno: `${documentosCoee}#enfase`, rotuloLink: "Ver no COEE" },
    { titulo: "Projeto Pedagógico do Curso (PPC)", texto: "Objetivos, perfil do egresso, estrutura curricular e normas do curso (2023, PDF).", interno: "documentos/ppc-engenharia-eletrica-2023.pdf", rotuloLink: "Abrir o PPC" }
  ]
};

/* Engenharia Elétrica › Avaliação do curso
 * Fontes: PPC 2023 (Enade 2014 e 2019, CPC 2019, portarias); notícia da UFOP sobre o Enade 2023;
 * notícia da UFOP de 24/10/2023 sobre o Guia da Faculdade (Estadão/Quero Educação). */
export const avaliacaoEE = {
  // Textos da aba Avaliação, em formato de matéria.
  intro: [
    "Todo curso de graduação no Brasil passa por avaliações periódicas do Ministério da Educação, e algumas publicações independentes também classificam os cursos. Esses indicadores ajudam a comparar instituições e são um bom ponto de partida para quem está escolhendo onde estudar.",
    "A Engenharia Elétrica da UFOP tem conceito 4 no Enade e no Conceito Preliminar de Curso, numa escala de 1 a 5, e quatro estrelas no Guia da Faculdade."
  ],
  comparacaoTexto: "No Enade de 2023, a nota média dos concluintes da UFOP na prova de conhecimentos específicos de Engenharia Elétrica foi 41,5. O resultado ficou acima da média dos cursos de Minas Gerais, da Região Sudeste e do Brasil.",
  indicadores: [
    { valor: "4", rotulo: "Conceito Enade", detalhe: "Edição 2023", href: "https://enade.inep.gov.br/enade/#!/relatorioIES", rotuloLink: "Relatórios do Enade" },
    { valor: "4", rotulo: "Conceito Preliminar de Curso (CPC)", detalhe: "Avaliação de 2019", href: "http://emec.mec.gov.br/emec/consulta-cadastro/detalhamento/d96957f455f6405d14c6542552b0f6eb/Ng==/9f1aa921d96ca1df24a34474cc171f61/ODQ=", rotuloLink: "Ver no e-MEC" },
    { valor: "4★", rotulo: "Guia da Faculdade", detalhe: "Edição 2023 (Estadão e Quero Educação)", href: "https://ufop.br/noticias/ensino/cursos-da-ufop-recebem-cinco-estrelas-no-guia-da-faculdade", rotuloLink: "Ver notícia da UFOP" }
  ],
  // Fonte: relatório do Enade 2023 (apresentação da Mostra de Profissões).
  comparacaoEnade: {
    titulo: "Nota média dos concluintes no componente específico do Enade 2023",
    nota: "Quanto maior, melhor. Compara o curso com a média dos cursos de Engenharia Elétrica de Minas Gerais (UF), da Região Sudeste e do Brasil.",
    itens: [
      { rotulo: "Engenharia Elétrica UFOP", valor: 41.5, destaque: true },
      { rotulo: "Minas Gerais", valor: 38.9 },
      { rotulo: "Região Sudeste", valor: 35.7 },
      { rotulo: "Brasil", valor: 35.5 }
    ]
  },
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
// Textos da aba Bolsas, em formato de matéria.
export const bolsasTexto = {
  intro: [
    "Ao longo do curso, você pode receber uma bolsa da UFOP para participar de atividades de pesquisa, extensão ou ensino. Além do apoio financeiro, essas atividades aproximam o estudante dos professores, desenvolvem habilidades que a sala de aula sozinha não ensina e rendem experiência para o currículo.",
    "Não é preciso esperar os últimos períodos para procurar uma oportunidade. O que conta é o interesse e a disponibilidade para dedicar algumas horas por semana ao projeto. Muitos projetos também aceitam voluntários, uma boa forma de começar enquanto não há bolsa disponível.",
    "Na maioria dos casos, o caminho começa com uma conversa. Procure um professor da área que desperta sua curiosidade, pergunte sobre os projetos dele e se há vagas. É o professor quem submete o projeto ao edital e seleciona os bolsistas, por isso demonstrar interesse antes da abertura do edital faz diferença."
  ],
  projetos: "As bolsas abaixo estão ligadas a projetos coordenados por professores. Cada pró-reitoria publica seus editais em épocas diferentes do ano, por isso vale acompanhar os sites e conversar com os docentes com antecedência.",
  assistencia: [
    "A UFOP também oferece auxílios a estudantes em situação de vulnerabilidade socioeconômica, para que possam se dedicar ao curso com tranquilidade. Entre eles está a bolsa alimentação, além de outros auxílios.",
    "A seleção é feita pela Pró-Reitoria de Assuntos Comunitários e Estudantis (PRACE), com base em análise socioeconômica, em períodos divulgados ao longo do ano. Se esse for o seu caso, acompanhe os editais desde o ingresso no curso."
  ]
};

export const bolsas = [
  { titulo: "Iniciação científica", quem: "PROPP · editais semestrais", texto: "Você participa de uma pesquisa sob orientação de um professor: estuda o tema, faz experimentos ou simulações e apresenta os resultados em eventos científicos. É também uma boa porta de entrada para o mestrado. Procure um docente da área de interesse, que submete o projeto no edital.", href: "https://www.propp.ufop.br/pesquisa/iniciacao-cientifica", interno: "pesquisa-extensao/iniciacao-cientifica/" },
  { titulo: "Extensão", quem: "PROEX · edital anual", texto: "Leva o conhecimento da universidade à comunidade, em projetos com escolas, empresas e a população da região. Desenvolve a comunicação e o trabalho em equipe. O professor responsável submete o projeto e seleciona os bolsistas.", interno: "pesquisa-extensao/extensao/" },
  { titulo: "Monitoria", quem: "PROGRAD · editais semestrais", texto: "O monitor apoia os colegas em uma disciplina que já cursou, ajudando a esclarecer conteúdos e superar dificuldades. É uma forma de revisar a matéria e ter um primeiro contato com a docência. O professor da disciplina submete o projeto.", href: "https://prograd.ufop.br/monitoria" },
  { titulo: "Pró-Ativa", quem: "PROGRAD · edital anual", texto: "Projetos de melhoria do ensino de graduação, em que estudantes e professores desenvolvem juntos novos materiais e práticas pedagógicas.", href: "https://prograd.ufop.br/pro-ativa" },
  { titulo: "Bolsas institucionais", quem: "Diversos setores da UFOP", texto: "Vagas em setores da universidade ligadas a metas do Plano de Desenvolvimento Institucional. Os processos seletivos são divulgados no portal da UFOP.", href: "https://ufop.br/" },
  { titulo: "Assistência estudantil", quem: "PRACE", grupo: "assistencia", texto: "Bolsa alimentação e outros auxílios na página da PRACE.", href: "http://www.prace.ufop.br/assistencia-estudantil/bolsas-0" }
];

/* Engenharia Elétrica › Perguntas frequentes: dúvidas de quem está CONHECENDO o curso.
 * Fontes: PPC 2023, Enade 2023, Guia da Faculdade 2023 e apresentação da Mostra de Profissões. */
const ee = "ensino/graduacao/engenharia-eletrica/";
export const perguntasEE = [
  { pergunta: "O que faz um engenheiro eletricista?", resposta: "Projeta, opera e mantém sistemas que usam eletricidade: da geração e distribuição de energia ao controle de máquinas e processos industriais, passando por eletrônica, telecomunicações e sistemas embarcados.", interno: ee, rotuloLink: "Áreas de atuação" },
  { pergunta: "Qual a diferença entre Engenharia Elétrica e os cursos de tecnologia?", resposta: "A Engenharia Elétrica é um bacharelado de 5 anos, com formação ampla e as atribuições profissionais de engenheiro. Os cursos superiores de tecnologia duram 3 anos e têm formação mais focada e aplicada em uma área. Os currículos são integrados.", interno: "ensino/graduacao/", rotuloLink: "Conheça todos os cursos" },
  { pergunta: "Como faço para entrar no curso?", resposta: "A principal forma de ingresso é o Sisu, com a nota do Enem. Também há vagas por reopção de curso, transferência, portador de diploma, PEC-G e programas de mobilidade. São duas entradas por ano: no 1º semestre (turma da noite) e no 2º semestre (turma da tarde).", interno: ee, rotuloLink: "Ficha do curso" },
  { pergunta: "Quanto tempo dura e em que horário são as aulas?", resposta: "O curso dura 10 semestres (5 anos), com prazo máximo de 7 anos e meio. As aulas são à tarde e à noite.", interno: ee, rotuloLink: "Ver o curso em números" },
  { pergunta: "Preciso ser muito bom em matemática e física?", resposta: "Gostar de matemática e física ajuda, porque elas são a base dos primeiros períodos. Mas ninguém precisa chegar sabendo tudo: o curso começa pelos fundamentos e há monitorias e tutorias para apoiar os estudantes.", interno: `${ee}disciplinas/`, rotuloLink: "Veja como o curso avança" },
  { pergunta: "O curso tem aulas práticas?", resposta: "Sim, muitas. As disciplinas têm aulas de laboratório desde o primeiro período, em laboratórios de circuitos, eletrônica, máquinas, controle e telecomunicações.", interno: "departamento/infraestrutura/", rotuloLink: "Visite os laboratórios em 360°" },
  { pergunta: "O curso é bem avaliado?", resposta: "Sim. Teve conceito 4 no Enade 2023, com nota média dos concluintes acima das médias de Minas Gerais e do Brasil, e recebeu 4 estrelas no Guia da Faculdade 2023.", interno: `${ee}avaliacao/`, rotuloLink: "Avaliação do curso" },
  { pergunta: "Onde posso trabalhar depois de formado?", resposta: "Em siderurgia, mineração, concessionárias de energia, indústrias, empresas de telecomunicações e de tecnologia, consultorias, pesquisa e ensino. A região de João Monlevade abriga grandes empresas, como ArcelorMittal e Vale.", interno: ee, rotuloLink: "Onde atuar" },
  { pergunta: "Dá para fazer pesquisa, projetos e participar de equipes?", resposta: "Sim. Há iniciação científica, projetos de extensão, a empresa júnior Ascender Jr e o núcleo de robótica Locobots. Depois da graduação, é possível seguir no mestrado em Engenharia Elétrica (PPGEE).", interno: "pesquisa-extensao/", rotuloLink: "Pesquisa e extensão no DEELT" },
  { pergunta: "Existem bolsas e auxílios?", resposta: "Sim: bolsas de iniciação científica, extensão e monitoria, além da assistência estudantil da UFOP (alimentação e outros auxílios).", interno: `${ee}bolsas/`, rotuloLink: "Ver bolsas" },
  { pergunta: "Como é estudar em João Monlevade?", resposta: "João Monlevade tem cerca de 83 mil habitantes e fica a 117 km de Belo Horizonte. O campus do ICEA reúne cerca de 1.300 estudantes.", interno: "contatos/", rotuloLink: "Onde estamos" }
];

/*
 * GUARDADO PARA O COEE (não aparece no site por enquanto).
 * Perguntas de quem JÁ É ALUNO; devem ir para a página do colegiado quando ela for integrada.
 */
export const perguntasCoee = [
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
// Fonte: texto da página de apresentação do PPGEE (ppgee.ufop.br/apresentacao), versão resumida.
export const posGraduacao = {
  nome: "Programa de Pós-Graduação em Engenharia Elétrica (PPGEE)",
  href: "https://ppgee.ufop.br/apresentacao",
  numeros: [
    { valor: "Mestrado", rotulo: "acadêmico e presencial" },
    { valor: "2024", rotulo: "início das atividades (agosto)" },
    { valor: "2", rotulo: "linhas de pesquisa" },
    { valor: "2 campi", rotulo: "João Monlevade (UFOP) e Itabira (UNIFEI)" }
  ],
  texto: [
    "O Programa de Pós-Graduação em Engenharia Elétrica (PPGEE), em nível de Mestrado, é um programa em associação ampla entre a Universidade Federal de Ouro Preto (UFOP), campus de João Monlevade, por meio do Instituto de Ciências Exatas e Aplicadas (ICEA), e a Universidade Federal de Itajubá (UNIFEI), campus de Itabira, por meio do Instituto de Ciências Tecnológicas (ICT).",
    "O programa tem como propósito a capacitação científica e tecnológica de recursos humanos com amplo domínio na área de concentração de Sistemas Elétricos e Eletrônicos, visando à atuação desses profissionais no ensino, na pesquisa e no desenvolvimento tecnológico."
  ],
  missao: "Formar mestres com conhecimentos teórico-práticos voltados à excelência na Engenharia Elétrica e áreas afins, produzir e disseminar conhecimento por meio de pesquisa científica relevante e contribuir para o desenvolvimento das regiões do Médio Piracicaba e do Vale do Aço, com uma visão de sustentabilidade.",
  linhas: [
    { nome: "Smart Grids e Energia Renovável", tipo: "Linha 1", href: "https://ppgee.ufop.br/smart-grids-e-energia-renovavel" },
    { nome: "Sistemas e Controle", tipo: "Linha 2", href: "https://ppgee.ufop.br/sistemas-e-controle" }
  ],
  links: [
    { rotulo: "Apresentação do programa", href: "https://ppgee.ufop.br/apresentacao" },
    { rotulo: "Processo seletivo", href: "https://ppgee.ufop.br/processo-seletivo" },
    { rotulo: "Corpo docente", href: "https://ppgee.ufop.br/corpo-docente" },
    { rotulo: "Estrutura curricular", href: "https://ppgee.ufop.br/estrutura-curricular" },
    { rotulo: "Perguntas frequentes", href: "https://ppgee.ufop.br/perguntas-frequentes" }
  ],
  wip: ""
};
