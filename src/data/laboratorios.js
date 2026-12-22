/*
 * Laboratórios — FONTE ÚNICA (conteúdo ESTÁTICO, muda com deploy).
 * Cada registro gera o card na lista e, quando tem "slug", as páginas do
 * laboratório com as abas Sobre, Normas e funcionamento, Equipe e Horários e monitoria.
 *
 *   tipo        "ensino" → Departamento › Infraestrutura · "pesquisa" → Pesquisa › Laboratórios
 *   slug        endereço do laboratório (letras minúsculas e hífens). Sem slug = só o card.
 *   resumo      uma frase para o card
 *   descricao   parágrafos da aba "Normas e funcionamento"
 *   equipamentos, disciplinas   listas opcionais (mesma aba)
 *   coordenador, tecnicos       pessoas (virão da planilha; por enquanto ficam aqui)
 *   documentos  [{ titulo, resumo, link }] — documentos sempre como link
 *   foto, panorama   nome de arquivo em src/assets/images/ ou URL completa
 *   panoramas   [{ arquivo, rotulo }] quando houver mais de uma foto 360° (substitui "panorama")
 *   tour360     link externo opcional de visita 360°
 *   exemplo     nome do conjunto fictício de demonstração (src/data/laboratorio-*-exemplo.js)
 *   wip         o que falta conferir (faixa "Em construção" nas páginas do laboratório)
 *
 * Este arquivo não importa imagens para continuar legível pelo Node (menu e testes).
 */

export const laboratorios = [
  {
    tipo: "ensino", slug: "circuitos-eletricos", nome: "Laboratório de Circuitos Elétricos", sala: "H202",
    resumo: "Primeiro contato com equipamentos e instrumentos de corrente contínua e alternada.",
    descricao: [
      "O Laboratório de Circuitos Elétricos é o espaço em que os estudantes aprendem a utilizar equipamentos, instrumentos e ferramentas de corrente contínua e alternada.",
      "As práticas abordam as leis de circuitos, circuitos trifásicos, resposta em frequência, circuitos magneticamente acoplados e filtros passivos."
    ],
    coordenador: "", tecnicos: "", documentos: [], foto: "imagem360-lab-circuitos.jpg", panorama: "imagem360-lab-circuitos.jpg", tour360: "",
    wip: "Confirmar coordenação, técnicos e disciplinas atendidas."
  },
  {
    tipo: "ensino", slug: "eletronica-analogica", nome: "Laboratório de Eletrônica Analógica", sala: "H302",
    resumo: "Aulas práticas de eletrônica e eletrotécnica para os cursos de engenharia.",
    descricao: [
      "O Laboratório de Eletrônica Analógica atende às aulas práticas das disciplinas de eletrônica e eletrotécnica dos cursos de Engenharia Elétrica e Engenharia de Computação.",
      "O laboratório conta com apoio técnico às aulas, à manutenção do espaço e ao atendimento de estudantes fora do horário das disciplinas."
    ],
    equipamentos: ["Fontes de alimentação ajustáveis", "Osciloscópios", "Multímetros", "Matrizes de contato (protoboards)", "Computadores", "Componentes eletrônicos diversos"],
    coordenador: "", tecnicos: "", documentos: [], foto: "", panorama: "", tour360: "",
    wip: "Confirmar coordenação, técnicos e disciplinas atendidas."
  },
  {
    tipo: "ensino", slug: "controle-automacao", nome: "Laboratório de Controle e Automação", sala: "H204, H205 e H206",
    resumo: "Três salas com bancadas de controle, robótica e plataformas de automação industrial.",
    descricao: [
      "O Laboratório de Controle e Automação reúne o conteúdo prático das disciplinas de sistemas de controle e automação e ocupa três salas.",
      "A sala H204 dispõe de montagens experimentais, kits móveis e um braço robótico didático. A sala H205 tem uma plataforma que simula uma linha de produção. A sala H206 concentra plataformas de automação industrial com controladores lógicos programáveis e uma planta didática com instrumentação em rede Foundation Fieldbus."
    ],
    equipamentos: ["Braço robótico didático Arm Robot Trainer (ARM-7220-4) — H204", "Plataforma de simulação de linha de produção Automation Trainer (ED-4031) — H205", "Plataformas com CLPs Exsto XC 103 e XC 201 — H206", "Planta didática Smar com rede Foundation Fieldbus — H206"],
    disciplinas: ["Informática Industrial", "Disciplinas eletivas da ênfase em Sistemas de Controle"],
    coordenador: "", tecnicos: "", documentos: [], foto: "imagem360-lab-controleA.jpg", tour360: "",
    panoramas: [
      { arquivo: "imagem360-lab-controleA.jpg", rotulo: "Automação industrial (CLPs e planta Smar)" },
      { arquivo: "imagem360-lab-controleB.jpg", rotulo: "Linha de produção didática" }
    ],
    wip: "Confirmar coordenação, técnicos, lista de disciplinas e a sala de cada foto 360°."
  },
  {
    tipo: "ensino", slug: "sistemas-eletricos-industriais", nome: "Laboratório de Sistemas Elétricos Industriais", sala: "H201",
    resumo: "Máquinas elétricas, acionamentos, eletrônica de potência e qualidade de energia.",
    descricao: [
      "O Laboratório de Sistemas Elétricos Industriais é dedicado às práticas com máquinas elétricas estáticas e rotativas e à eletrônica de potência aplicada a sistemas elétricos.",
      "As atividades incluem medições em corrente alternada trifásica, correção do fator de potência e estudos de qualidade de energia."
    ],
    disciplinas: ["Acionamentos Elétricos", "Máquinas Elétricas I", "Máquinas Elétricas II"],
    coordenador: "", tecnicos: "", documentos: [], foto: "imagem360-lab-industriais.jpg", panorama: "imagem360-lab-industriais.jpg", tour360: "",
    wip: "Confirmar coordenação, técnicos e equipamentos."
  },
  {
    tipo: "ensino", slug: "radiofrequencia", nome: "Laboratório de Radiofrequência", sala: "H303",
    resumo: "Telecomunicações: geração e análise de sinais, antenas e comunicação LoRa.",
    descricao: [
      "O Laboratório de Radiofrequência integra a área de Telecomunicações e atende às aulas práticas das disciplinas da área.",
      "Também apoia trabalhos de conclusão de curso, projetos de extensão e o Projeto Integrador."
    ],
    equipamentos: ["Geradores de sinais AM/FM", "Analisadores de espectro", "Multímetros de alta precisão", "Kit de antenas", "Gateway de comunicação LoRa"],
    disciplinas: ["Fundamentos de Comunicações", "Propagação de Ondas de Rádio", "Antenas e Propagação"],
    coordenador: "", tecnicos: "", documentos: [], foto: "", panorama: "", tour360: "",
    wip: "Confirmar coordenação e técnicos."
  },
  {
    tipo: "ensino", slug: "processamento-sinais", nome: "Laboratório de Processamento de Sinais", sala: "H301",
    resumo: "Processamento digital de sinais, telecomunicações e aprendizado de máquina.",
    descricao: [
      "O Laboratório de Processamento de Sinais integra a área de Telecomunicações e é utilizado no ensino de processamento de sinais na graduação.",
      "O espaço também recebe trabalhos de conclusão de curso, iniciação científica, pesquisa e extensão em telecomunicações, processamento de sinais e aprendizado de máquina."
    ],
    equipamentos: ["Computadores", "Osciloscópios", "Geradores de funções", "Placas de aquisição de dados National Instruments", "Câmara acústica", "Kits para sinais de voz, vídeo e biometria"],
    disciplinas: ["Sinais e Sistemas", "Fundamentos de Comunicações", "Processamento Digital de Sinais", "Disciplinas eletivas de Telecomunicações"],
    coordenador: "", tecnicos: "", documentos: [], foto: "imagem360-lab-processamento-sinais.jpg", panorama: "imagem360-lab-processamento-sinais.jpg", tour360: "",
    wip: "Confirmar coordenação e técnicos."
  },
  {
    tipo: "ensino", slug: "eletronica-digital", nome: "Laboratório de Eletrônica Digital", sala: "H304",
    resumo: "Sistemas digitais, microcontroladores, FPGAs e eletrônica embarcada.",
    descricao: [
      "O Laboratório de Eletrônica Digital atende às aulas práticas de eletrônica digital, microcontroladores e eletrônica embarcada, e apoia projetos de iniciação científica, extensão e trabalhos de conclusão de curso.",
      "Durante as aulas práticas, estudantes e professores contam com o apoio dos técnicos do laboratório."
    ],
    equipamentos: ["Computadores com acesso à internet", "Fontes de alimentação ajustáveis", "Geradores de sinais", "Multímetros", "Osciloscópios digitais", "Kits de desenvolvimento (circuitos lógicos, microcontroladores e FPGAs)", "Matrizes de contato e componentes"],
    disciplinas: ["Princípios de Eletrônica Digital", "Microprocessadores e Microcontroladores", "Eletrônica Embarcada", "Eletivas: sistemas embarcados para controle, automação em tempo real, interfaceamento de sistemas e domótica"],
    coordenador: "Prof. Thainan Santos Theodoro", tecnicos: "Thiago e Diogo", documentos: [],
    foto: "imagem360-lab-digital-H304.jpg", panorama: "imagem360-lab-digital-H304.jpg", tour360: "",
    exemplo: "digital", wip: ""
  },
  { tipo: "pesquisa", nome: "Laboratório de pesquisa (exemplo)", sala: "a definir", coordenador: "Prof. Fulano (exemplo)", tecnicos: "", foto: "", panorama: "", tour360: "" }
];

/** Página do mapa do site onde fica cada tipo de laboratório. */
export const paginaDoTipo = { ensino: "departamento/infraestrutura/", pesquisa: "pesquisa/laboratorios/" };

/* Aba Monitoria: textos iguais para todos os laboratórios. Os horários vêm da aba "monitorias" da planilha. */
export const textosMonitoria = {
  selecao: "Os monitores são selecionados por edital do Programa de Monitoria da Prograd, publicado a cada semestre. As vagas são divulgadas pelos professores das disciplinas.",
  linkSelecao: { rotulo: "Programa de monitoria da Prograd", href: "https://prograd.ufop.br/monitoria" },
  atendimento: "Para tirar dúvidas, vá ao laboratório no horário de monitoria. Não é preciso agendar: leve as dúvidas e o material da disciplina."
};
