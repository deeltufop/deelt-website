/*
 * Cursos de graduação do DEELT — FONTE ÚNICA.
 * Cada registro gera a página do curso (menu Ensino), o card em Ensino › Graduação
 * e, quando tem "abas", as subpáginas do curso. Nenhuma página é copiada.
 *
 * Regra (plan/plan.md, 8.2): a página do curso é para CONHECER o curso.
 * Informação técnica (TCC, estágio, extensão, atividades, aproveitamento, ênfase,
 * formulários, prazos) fica só no colegiado; aqui há apenas um resumo e o link.
 *
 *   slug, nome, rotulo (menu), grau, colegiado (slug em colegiados.js ou "")
 *   resumo       uma frase para o card
 *   descricao    parágrafos de apresentação
 *   dados        [{ rotulo, valor, wip? }] — fatos rápidos (duração, vagas, turno…)
 *   formacao     [{ titulo, texto, interno? }] — como o aluno se forma (resumo + link ao colegiado)
 *   areas        áreas de atuação
 *   setores      setores onde o egresso trabalha
 *   links        [{ rotulo, href? , interno? }]
 *   abas         subpáginas (só cursos com conteúdo para isso)
 *   wip          o que falta confirmar (faixa "Em construção")
 */

const matrizInterativa = "https://deeltufop.github.io/matriz_curricular_ee/";
const acervoDisciplinas = "https://drive.google.com/drive/folders/1LuVBmyiDNib__B-bV4F6dTpi_JRhNQJ7";
const documentosCoee = "colegiados/coee/documentos/";

export const cursos = [
  {
    slug: "engenharia-eletrica",
    nome: "Engenharia Elétrica",
    rotulo: "Engenharia Elétrica",
    grau: "Bacharelado",
    colegiado: "coee",
    resumo: "Formação ampla em energia, controle, telecomunicações e eletrônica, com muita prática de laboratório e três ênfases opcionais.",
    // Fonte: Projeto Pedagógico do Curso (PPC) de 2023, salvo indicação.
    numeros: [
      { valor: "80", rotulo: "vagas por ano", detalhe: "40 no 1º semestre (noite) e 40 no 2º (tarde)" },
      { valor: "10", rotulo: "semestres", detalhe: "mínimo de 5 anos; máximo de 7,5" },
      { valor: "3.700", rotulo: "horas de curso", detalhe: "incluindo estágio, TCC e extensão" },
      { valor: "4", rotulo: "no Enade 2023", detalhe: "conceito de 1 a 5" }
    ],
    descricao: [
      "O curso de Engenharia Elétrica começou em 2009, no Instituto de Ciências Exatas e Aplicadas (ICEA), em João Monlevade, como parte do programa de expansão das universidades federais (Reuni). É público, gratuito e presencial.",
      "A formação é generalista: o estudante passa por sistemas elétricos de potência, controle de processos, telecomunicações e eletrônica, com uma base sólida em matemática, física e computação. Uma carga horária elevada de aulas de laboratório acompanha as disciplinas desde o início do curso, e disciplinas profissionalizantes já aparecem no primeiro período.",
      "O curso nasceu ligado à vocação industrial da região, marcada pela mineração e pela metalurgia, e forma engenheiros para manter e operar sistemas existentes e para desenvolver novas tecnologias."
    ],
    dados: [
      { rotulo: "Titulação", valor: "Bacharel em Engenharia Elétrica" },
      { rotulo: "Modalidade", valor: "Presencial, regime semestral" },
      { rotulo: "Turnos", valor: "Tarde e noite (entrada no 1º semestre à noite; no 2º, à tarde)" },
      { rotulo: "Ingresso", valor: "Sisu, além de reopção, transferência, portador de diploma, PEC-G e mobilidade" },
      { rotulo: "Reconhecimento", valor: "Portaria MEC nº 181/2016, renovada pela Portaria nº 111/2021" }
    ],
    cargaHoraria: [
      { rotulo: "Disciplinas obrigatórias", horas: 2850 },
      { rotulo: "Disciplinas eletivas", horas: 300 },
      { rotulo: "Atividades (estágio, TCC, extensão e atividades complementares)", horas: 550 }
    ],
    // Visão geral: texto e gráfico de pizza da formação (PPC 2023, Tabelas 10 e 11).
    formacaoTexto: [
      "São 3.700 horas ao longo de dez semestres. A maior parte, 2.850 horas, está nas disciplinas obrigatórias, que vão da matemática e da física às aulas práticas de laboratório. Outras 300 horas são de disciplinas eletivas, escolhidas pelo estudante e que podem formar uma das três ênfases.",
      "Completam a formação o estágio supervisionado, feito na segunda metade do curso; o Trabalho de Conclusão de Curso, individual e avaliado por uma banca; as atividades de extensão, em projetos junto à sociedade; e as atividades complementares, como eventos, monitoria e iniciação científica."
    ],
    pizza: [
      { rotulo: "Disciplinas obrigatórias", horas: 2850, cor: "#87303b" },
      { rotulo: "Disciplinas eletivas", horas: 300, cor: "#c98a2e" },
      { rotulo: "Atividades de extensão", horas: 280, cor: "#2f7d5b" },
      { rotulo: "Estágio supervisionado", horas: 160, cor: "#2b4f7e" },
      { rotulo: "Atividades complementares", horas: 75, cor: "#7a4fa0" },
      { rotulo: "TCC", horas: 35, cor: "#fcc42c" }
    ],
    formacao: [
      { titulo: "Estágio", horas: "160 h", texto: "Estágio supervisionado obrigatório, feito na segunda metade do curso, em empresas ou instituições da área. Os últimos períodos têm carga horária menor para facilitar o estágio.", interno: `${documentosCoee}#estagio` },
      { titulo: "Trabalho de Conclusão de Curso", horas: "65 h", texto: "Trabalho individual, orientado por um professor, que resolve um problema de pesquisa ou prático da Engenharia Elétrica e é avaliado por uma banca.", interno: `${documentosCoee}#tcc` },
      { titulo: "Extensão", horas: "370 h", texto: "Ações junto à sociedade, incluindo a disciplina Projeto Integrador Extensionista, em que os estudantes desenvolvem protótipos e soluções para demandas reais.", interno: `${documentosCoee}#extensao` },
      { titulo: "Atividades complementares", horas: "75 h", texto: "Eventos, cursos, monitoria, iniciação científica e outras atividades acadêmicas, científicas e culturais realizadas durante o curso.", interno: `${documentosCoee}#atividades-extracurriculares` }
    ],
    enfases: {
      texto: "A ênfase é opcional. Quem quiser se especializar concentra as disciplinas eletivas e o TCC em uma das três áreas.",
      // Texto da Visão geral: para que serve e qual a vantagem de uma ênfase.
      paragrafos: [
        "Durante o curso, você passa por todas as grandes áreas da Engenharia Elétrica. Na reta final, pode escolher aprofundar a formação em uma delas: é a ênfase.",
        "Para isso, você concentra as disciplinas eletivas e o tema do TCC na mesma área. A vantagem é chegar ao mercado de trabalho, ou a um mestrado, com uma especialidade bem definida. Quem pretende trabalhar numa concessionária de energia sai mais preparado em sistemas de potência; quem se interessa por indústria e automação aprofunda os sistemas de controle; quem gosta de comunicação sem fio e redes segue em telecomunicações.",
        "A ênfase é opcional. Quem prefere uma formação mais variada pode distribuir as eletivas entre as três áreas."
      ],
      interno: `${documentosCoee}#enfase`,
      lista: [
        { nome: "Sistemas Elétricos de Potência", cor: "potencia", texto: "Geração, transmissão, distribuição e uso da energia elétrica, novas fontes de energia, máquinas e equipamentos elétricos." },
        { nome: "Sistemas de Controle", cor: "controle", texto: "Controle e automação de processos industriais, do monitoramento das variáveis à regulação do processo, com sistemas inteligentes e autônomos." },
        { nome: "Sistemas de Telecomunicações", cor: "telecomunicacoes", texto: "Aquisição e processamento de sinais, modulação e transmissão da informação por espaço livre, fibra óptica e outros meios." }
      ]
    },
    atribuicoes: "O egresso pode exercer as atribuições previstas nos artigos 8º e 9º da Resolução nº 218/1973 do Confea, que abrangem as modalidades eletrotécnica (energia elétrica, máquinas, medição e controle) e eletrônica (equipamentos eletrônicos e sistemas de comunicação).",
    areas: ["Geração, transmissão e distribuição de energia", "Fontes renováveis e eficiência energética", "Máquinas, acionamentos e eletrônica de potência", "Controle e automação de processos", "Telecomunicações e processamento de sinais", "Eletrônica analógica, digital e sistemas embarcados"],
    setores: ["Siderurgia e metalurgia", "Mineração", "Usinas e concessionárias de energia", "Indústria em geral", "Empresas de telecomunicações", "Pesquisa, ensino e empreendedorismo"],
    // Projetos e equipes (fonte: apresentação da Mostra de Profissões).
    projetosIntro: [
      "A formação vai além da sala de aula. Desde os primeiros períodos, você pode integrar uma equipe de robótica, atuar em projetos reais na empresa júnior, levar a tecnologia a escolas por meio da extensão ou desenvolver uma pesquisa com um professor.",
      "Não é preciso ter experiência prévia: os grupos recebem estudantes de todos os períodos e ensinam na prática. Essas atividades ajudam a descobrir afinidades, criar vínculos e chegar ao mercado de trabalho com experiência no currículo. Conheça alguns deles:"
    ],
    projetos: [
      { nome: "Ascender Jr", tipo: "Empresa júnior", texto: "Projetos elétricos, automação residencial, eficiência energética, sistemas fotovoltaicos e consultorias, feitos por estudantes.", href: "https://www.instagram.com/ascenderjr/", rotuloLink: "@ascenderjr" },
      { nome: "Locobots", tipo: "Núcleo de robótica", texto: "Desenvolve robôs para competições regionais, nacionais e internacionais e faz ações voluntárias na comunidade.", href: "https://www.instagram.com/locobots.ufop/", rotuloLink: "@locobots.ufop" },
      { nome: "Mentes Lógicas", tipo: "Projeto de extensão", texto: "Estudantes da graduação ensinam robótica para crianças de 8 a 10 anos em escolas parceiras.", href: "https://www.instagram.com/menteslogicasufop/", rotuloLink: "@menteslogicasufop" },
      { nome: "Iniciação científica e TCCs", tipo: "Pesquisa", texto: "Exemplos recentes: display tátil para o ensino de braile, veículo elétrico movido a energia solar e previsão de preços de energia com redes neurais.", interno: "pesquisa/iniciacao-cientifica/", rotuloLink: "Pesquisa no DEELT" }
    ],
    marcos: [
      { ano: "2009", titulo: "Início do curso", texto: "Primeira turma ingressa no 2º semestre, no ICEA, dentro do Reuni." },
      { ano: "2014", titulo: "Primeiros formados", texto: "Forma-se a primeira turma, e o curso faz seu primeiro Enade, com conceito 4." },
      { ano: "2016", titulo: "Reconhecimento pelo MEC", texto: "Portaria MEC nº 181, de 12 de maio de 2016." },
      { ano: "2021", titulo: "Reconhecimento renovado", texto: "Portaria MEC nº 111, de 4 de fevereiro de 2021." },
      { ano: "2023", titulo: "Novo Projeto Pedagógico", texto: "PPC atualizado às novas diretrizes das engenharias, com a extensão incorporada ao currículo." },
      { ano: "2023", titulo: "Conceito 4 no Enade e 4 estrelas", texto: "Conceito 4 no Enade e 4 estrelas no Guia da Faculdade (Estadão/Quero Educação)." }
    ],
    links: [
      { rotulo: "Projeto Pedagógico do Curso (PPC 2023, PDF)", interno: "documentos/ppc-engenharia-eletrica-2023.pdf", arquivo: true },
      { rotulo: "Matriz curricular interativa", href: matrizInterativa },
      { rotulo: "Colegiado do curso (COEE)", interno: "colegiados/coee/" }
    ],
    abas: [
      { id: "visao-geral", rotulo: "Visão geral", sufixo: "" },
      { id: "disciplinas", rotulo: "Disciplinas e ênfase", sufixo: "disciplinas/" },
      { id: "avaliacao", rotulo: "Avaliação do curso", sufixo: "avaliacao/" },
      { id: "bolsas", rotulo: "Bolsas", sufixo: "bolsas/" },
      { id: "faq", rotulo: "Perguntas frequentes", sufixo: "perguntas-frequentes/" }
    ],
    wip: ""
  },
  {
    slug: "automacao-industrial",
    nome: "Tecnologia em Automação Industrial",
    rotulo: "Automação Industrial",
    grau: "Tecnólogo",
    colegiado: "",
    numeros: [
      { valor: "20", rotulo: "vagas por ano" },
      { valor: "6", rotulo: "semestres", detalhe: "diploma de nível superior em 3 anos" },
      { valor: "100%", rotulo: "presencial", detalhe: "público e gratuito" }
    ],
    resumo: "Sistemas automatizados, instrumentação, redes industriais e supervisórios, alinhados à Indústria 4.0.",
    descricao: [
      "O Curso Superior de Tecnologia em Automação Industrial é público, gratuito e presencial, oferecido pelo ICEA em João Monlevade.",
      "A formação parte de uma base em matemática, física e computação e avança para práticas de laboratório em eletrônica, instrumentação, redes industriais e sistemas de controle. O currículo é integrado ao de Engenharia Elétrica, permite trajetórias flexíveis e está alinhado à Indústria 4.0 e às demandas industriais da região do Médio Piracicaba."
    ],
    dados: [
      { rotulo: "Grau", valor: "Tecnólogo (nível superior)" },
      { rotulo: "Modalidade", valor: "Presencial" },
      { rotulo: "Duração", valor: "3 anos (6 semestres)" },
      { rotulo: "Vagas", valor: "20 por ano" },
      { rotulo: "Turno", valor: "Predominantemente noturno, com algumas disciplinas à tarde" }
    ],
    perfil: "O tecnólogo analisa, especifica, programa, integra e opera sistemas automatizados e supervisiona sua manutenção.",
    areas: ["Instrumentação", "Redes industriais", "Sistemas supervisórios", "Eficiência energética"],
    setores: ["Siderurgia", "Metalurgia", "Mineração", "Demais indústrias de transformação"],
    links: [],
    wip: "Confirmar colegiado, PPC e matriz curricular do curso."
  },
  {
    slug: "eletronica-industrial",
    nome: "Tecnologia em Eletrônica Industrial",
    rotulo: "Eletrônica Industrial",
    grau: "Tecnólogo",
    colegiado: "",
    numeros: [
      { valor: "20", rotulo: "vagas por ano" },
      { valor: "6", rotulo: "semestres", detalhe: "diploma de nível superior em 3 anos" },
      { valor: "100%", rotulo: "presencial", detalhe: "público e gratuito" }
    ],
    resumo: "Projeto, operação e manutenção de sistemas e equipamentos eletrônicos da indústria.",
    descricao: [
      "O Curso Superior de Tecnologia em Eletrônica Industrial é público, gratuito e presencial, oferecido pelo ICEA em João Monlevade.",
      "O curso valoriza o aprender fazendo: as aulas teóricas são acompanhadas de práticas em laboratório, com currículo alinhado às necessidades do mercado e às tecnologias da Indústria 4.0."
    ],
    dados: [
      { rotulo: "Grau", valor: "Tecnólogo (nível superior)" },
      { rotulo: "Modalidade", valor: "Presencial" },
      { rotulo: "Duração", valor: "3 anos (6 semestres)" },
      { rotulo: "Vagas", valor: "20 por ano" },
      { rotulo: "Turno", valor: "Predominantemente noturno, com algumas disciplinas à tarde" }
    ],
    perfil: "O tecnólogo projeta, desenvolve e executa projetos, além de operar e manter sistemas e equipamentos eletrônicos utilizados na indústria.",
    areas: ["Eletrônica", "Instrumentação", "Automação", "Controle de equipamentos e processos industriais"],
    setores: ["Siderurgia", "Mineração", "Metalurgia", "Energia", "Óleo e gás", "Demais segmentos industriais"],
    links: [],
    wip: "Confirmar colegiado, PPC e matriz curricular do curso."
  },
  {
    slug: "eletrotecnica-industrial",
    nome: "Tecnologia em Eletrotécnica Industrial",
    rotulo: "Eletrotécnica Industrial",
    grau: "Tecnólogo",
    colegiado: "",
    numeros: [
      { valor: "20", rotulo: "vagas por ano" },
      { valor: "6", rotulo: "semestres", detalhe: "diploma de nível superior em 3 anos" },
      { valor: "100%", rotulo: "presencial", detalhe: "público e gratuito" }
    ],
    resumo: "Instalações elétricas, energia solar e eólica, eficiência energética e veículos elétricos.",
    descricao: [
      "O Curso Superior de Tecnologia em Eletrotécnica Industrial é público, gratuito e presencial, oferecido pelo ICEA em João Monlevade.",
      "O curso prepara o estudante para atuar na indústria ou empreender, com formação em instalações elétricas, energia solar e eólica, eficiência energética e tecnologias para veículos elétricos. O currículo acompanha as novas tecnologias, as demandas do mercado e a Indústria 4.0."
    ],
    dados: [
      { rotulo: "Grau", valor: "Tecnólogo (nível superior)" },
      { rotulo: "Modalidade", valor: "Presencial" },
      { rotulo: "Duração", valor: "3 anos (6 semestres)" },
      { rotulo: "Vagas", valor: "20 por ano" },
      { rotulo: "Turno", valor: "Predominantemente diurno, com algumas disciplinas à noite" }
    ],
    perfil: "O tecnólogo projeta e executa projetos, instala, opera e mantém sistemas e equipamentos elétricos, e pode empreender, criando produtos, soluções tecnológicas ou serviços especializados.",
    areas: ["Instalações elétricas", "Geração e distribuição de energia", "Energias renováveis", "Eficiência energética", "Veículos elétricos"],
    setores: ["Siderurgia", "Mineração", "Metalurgia", "Energia", "Demais segmentos industriais"],
    links: [],
    wip: "Confirmar colegiado, PPC e matriz curricular do curso."
  },
  {
    slug: "energias-renovaveis",
    nome: "Tecnologia em Energias Renováveis",
    rotulo: "Energias Renováveis",
    grau: "Tecnólogo",
    colegiado: "",
    numeros: [
      { valor: "20", rotulo: "vagas por ano" },
      { valor: "6", rotulo: "semestres", detalhe: "diploma de nível superior em 3 anos" },
      { valor: "100%", rotulo: "presencial", detalhe: "público e gratuito" }
    ],
    resumo: "Energia solar, eólica, armazenamento, eficiência energética e geração distribuída.",
    descricao: [
      "O Curso Superior de Tecnologia em Energias Renováveis é público, gratuito e presencial, oferecido pelo ICEA em João Monlevade.",
      "O curso prepara o estudante para trabalhar com energia limpa ou empreender, com teoria e prática em laboratório. A formação abrange energia solar, eólica e outras fontes renováveis, geração, armazenamento e uso eficiente da energia."
    ],
    dados: [
      { rotulo: "Grau", valor: "Tecnólogo (nível superior)" },
      { rotulo: "Modalidade", valor: "Presencial" },
      { rotulo: "Duração", valor: "3 anos (6 semestres)" },
      { rotulo: "Vagas", valor: "20 por ano" },
      { rotulo: "Turno", valor: "Predominantemente diurno, com algumas disciplinas à noite" }
    ],
    perfil: "O tecnólogo desenvolve e executa projetos, instala, opera e mantém sistemas de geração de energia renovável, e pode empreender com soluções tecnológicas, instalação, manutenção e consultoria.",
    areas: ["Sistemas solares fotovoltaicos", "Energia eólica", "Armazenamento de energia", "Eficiência energética", "Geração distribuída"],
    setores: ["Empresas de energia", "Indústrias", "Mineradoras", "Propriedades rurais", "Demais setores"],
    links: [],
    wip: "Confirmar colegiado, PPC e matriz curricular do curso."
  }
];

/** Caminho da página de um curso. */
export const caminhoCurso = (curso) => `ensino/graduacao/${curso.slug}/`;

/** Links úteis comuns a todos os cursos (fonte: site atual do DEELT). */
export const linksGraduacao = [
  { rotulo: "Horários de aula", href: "https://zeppelin10.ufop.br/HorarioAulas/" },
  { rotulo: "Mapa de salas do ICEA", href: "https://icea.ufop.br/mapa-de-salas" },
  { rotulo: "Oportunidades de estágio e trainee", href: "https://estagiostraineeicea.wordpress.com/" },
  { rotulo: "Biblioteca (SISBIN)", href: "http://www.sisbin.ufop.br/" }
];

export { matrizInterativa, acervoDisciplinas };
