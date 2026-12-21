/*
 * "Escada da formação" de Engenharia Elétrica (aba Disciplinas e ênfase).
 * Linguagem acessível para quem está conhecendo o curso. Agrupa TEMAS, não disciplinas:
 * a lista completa de disciplinas é a matriz curricular interativa.
 * Baseado na figura de Thainan (matriz em degraus). "icone" = nome em components/IconeTema.astro.
 */
export const jornadaEE = [
  {
    numero: 1, titulo: "Formação científica", cor: "#dbe8f7",
    texto: "A base de tudo: a matemática, a física e a programação que o engenheiro usa para descrever e resolver problemas.",
    temas: [
      { nome: "Cálculos", icone: "calculo", texto: "A matemática da variação: taxas, áreas e acúmulos. É a linguagem usada em todo o resto do curso." },
      { nome: "Físicas", icone: "fisica", texto: "Mecânica, eletricidade, magnetismo e ondas: como a natureza funciona, explicado com números." },
      { nome: "Programação", icone: "programacao", texto: "Escrever algoritmos para que o computador resolva problemas e automatize tarefas." },
      { nome: "Equações diferenciais", icone: "edo", texto: "Equações que descrevem coisas que mudam no tempo, como um capacitor carregando ou um motor acelerando." },
      { nome: "Análise numérica", icone: "numerica", texto: "Técnicas para o computador resolver problemas que não têm solução fácil à mão." }
    ]
  },
  {
    numero: 2, titulo: "Fundamentos da Engenharia Elétrica", cor: "#f6e0ee",
    texto: "Os conceitos que todo engenheiro eletricista domina, seja qual for a área em que vá atuar.",
    temas: [
      { nome: "Circuitos elétricos", icone: "circuito", texto: "Tensão, corrente e componentes como resistores, capacitores e indutores: o ABC da eletricidade." },
      { nome: "Sinais e sistemas", icone: "sinais", texto: "Como som, imagem e medições viram sinais e como esses sinais são filtrados e transformados." },
      { nome: "Eletrônica digital", icone: "digital", texto: "Os zeros e uns: portas lógicas e circuitos que formam computadores e celulares." },
      { nome: "Eletromagnetismo", icone: "eletromagnetismo", texto: "Campos elétricos e magnéticos, a física por trás de motores, transformadores e antenas." },
      { nome: "Modelagem de sistemas", icone: "modelagem", texto: "Traduzir um sistema real, mecânico ou elétrico, em equações para prever como ele se comporta." }
    ]
  },
  {
    numero: 3, titulo: "Núcleo tecnológico", cor: "#dcf3e0",
    texto: "As tecnologias centrais da Engenharia Elétrica, já com muitas aulas práticas de laboratório.",
    temas: [
      { nome: "Máquinas elétricas", icone: "maquina", texto: "Motores, geradores e transformadores: como a energia elétrica vira movimento e vice-versa." },
      { nome: "Eletrônica", icone: "eletronica", texto: "Transistores, amplificadores e fontes: os circuitos dentro de quase todo equipamento." },
      { nome: "Microcontroladores", icone: "chip", texto: "Pequenos computadores programáveis que controlam máquinas, sensores e eletrodomésticos." },
      { nome: "Sistemas de controle", icone: "controle", texto: "Fazer um sistema seguir o que se deseja sozinho, como um piloto automático ou um termostato." }
    ]
  },
  {
    numero: 4, titulo: "Aplicações industriais", cor: "#fdf0d0",
    texto: "O conhecimento aplicado ao chão de fábrica: medir, acionar e automatizar processos.",
    temas: [
      { nome: "Instrumentação eletrônica", icone: "instrumentacao", texto: "Sensores e circuitos para medir temperatura, pressão, vazão e outras grandezas." },
      { nome: "Acionamentos elétricos", icone: "acionamento", texto: "Controlar a velocidade e a força de motores elétricos usados na indústria." },
      { nome: "Informática industrial", icone: "robo", texto: "CLPs, robôs e redes industriais que automatizam linhas de produção." },
      { nome: "Eletrônica embarcada", icone: "embarcada", texto: "Eletrônica e software trabalhando juntos dentro de produtos, de carros a equipamentos médicos." }
    ]
  },
  {
    numero: 5, titulo: "Disciplinas avançadas e eletivas", cor: "#f8dfd2",
    texto: "Aprofundamento na área de interesse, que pode levar a uma das três ênfases do curso.",
    temas: [
      { nome: "Controle avançado", icone: "aviao", texto: "Controle multivariável e não linear para sistemas complexos, como aeronaves e robôs." },
      { nome: "Imagens e ondas", icone: "antena", texto: "Processamento de imagens e propagação de ondas: visão computacional e comunicação sem fio." },
      { nome: "Energia de qualidade", icone: "torre", texto: "Qualidade de energia e aterramento: eletricidade confiável e segura, da usina até a tomada." }
    ]
  }
];
