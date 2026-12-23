/*
 * inicio/fim: datas AAAA-MM-DD. "Em andamento", "A iniciar" e "Encerrado" são calculados (src/scripts/periodo.js).
 *
 * Pesquisa e Extensão — DADOS DE EXEMPLO (fictícios), só para ver como as páginas ficam
 * com bastante conteúdo. Nomes, projetos, publicações e TCCs são inventados; as fotos são
 * imagens do próprio site. A fonte definitiva (planilha/formulário) ainda será decidida.
 * Fotos: nome do arquivo em src/assets/images (resolvido por src/scripts/imagens.js).
 */
export const textoPesquisaExtensao = {
  intro: [
    "A pesquisa e a extensão fazem parte da formação no DEELT. Durante a graduação, você pode participar de iniciação científica, de projetos de extensão junto à comunidade e de grupos de pesquisa liderados pelos professores do departamento.",
    "Quem quiser seguir carreira acadêmica encontra continuidade no mestrado do Programa de Pós-Graduação em Engenharia Elétrica (PPGEE), oferecido pela UFOP em associação com a UNIFEI."
  ],
  aviso: "Conteúdo fictício para visualização do layout."
};

export const iniciacaoCientifica = [
  { slug: "nilm-redes-neurais", titulo: "Monitoramento de cargas residenciais com redes neurais (exemplo)", area: "Sistemas Eletrônicos", coordenador: "Prof. Bruno Costa (exemplo)", bolsistas: ["Ana Souza (exemplo)"], programa: "PIBIC/CNPq", inicio: "2026-03-01", fim: "2027-02-28", foto: "imagem360-lab-digital-H304.jpg",
    resumo: "Identificação de eletrodomésticos a partir da medição de energia em um único ponto da casa.",
    texto: ["O projeto estuda técnicas de monitoramento não intrusivo de cargas (NILM), que identificam quais aparelhos estão ligados a partir da corrente e da tensão medidas na entrada da residência.", "A bolsista coleta dados em bancada, treina redes neurais convolucionais e compara o desempenho com métodos clássicos. Os resultados serão apresentados no Seminário de Iniciação Científica da UFOP."] },
  { slug: "controle-conversor-boost", titulo: "Controle digital de conversor boost para painéis solares (exemplo)", area: "Eletrônica de Potência", coordenador: "Prof. Daniel Reis (exemplo)", bolsistas: ["Lucas Pereira (exemplo)"], programa: "PIP/UFOP", inicio: "2026-03-01", fim: "2026-12-31", foto: "imagem360-lab-industriais.jpg",
    resumo: "Projeto e implementação em microcontrolador do controle de um conversor para rastrear a máxima potência.",
    texto: ["O trabalho envolve modelagem do conversor, projeto do controlador e implementação em microcontrolador.", "Ao final, o protótipo é testado com um emulador de painel fotovoltaico no laboratório."] },
  { slug: "previsao-carga-cemig", titulo: "Previsão de carga em alimentadores de distribuição (exemplo)", area: "Sistemas Elétricos de Potência", coordenador: "Profa. Daniela Lima (exemplo)", bolsistas: ["Marina Costa (exemplo)", "Pedro Alves (exemplo)"], programa: "PIBIC/FAPEMIG", inicio: "2025-09-01", fim: "2026-08-31", foto: "imagem360-lab-circuitos.jpg",
    resumo: "Modelos de previsão de demanda com dados públicos de distribuidoras e simulação no OpenDSS.",
    texto: ["A partir da base de dados geográfica das distribuidoras, os bolsistas montam modelos de alimentadores da região e simulam cenários de crescimento de carga.", "O objetivo é avaliar o impacto de novas cargas, como carregadores de veículos elétricos, na rede local."] },
  { slug: "antena-lora", titulo: "Antenas impressas para comunicação LoRa (exemplo)", area: "Telecomunicações", coordenador: "Prof. Marcos Prado (exemplo)", bolsistas: ["Rafael Lima (exemplo)"], programa: "Voluntária", inicio: "2025-03-01", fim: "2025-12-31", foto: "imagem360-lab-processamento-sinais.jpg",
    resumo: "Projeto, simulação e medição de antenas de baixo custo para redes de sensores.",
    texto: ["O projeto percorreu todas as etapas: simulação eletromagnética, fabricação em placa de circuito impresso e medição.", "As antenas foram testadas em um enlace LoRa no campus."] },
  { slug: "identificacao-sistemas", titulo: "Identificação de sistemas aplicada a uma planta didática (exemplo)", area: "Sistemas de Controle", coordenador: "Profa. Ana Martins (exemplo)", bolsistas: ["Júlia Martins (exemplo)"], programa: "PIBIC/CNPq", inicio: "2026-09-01", fim: "2027-08-31", foto: "imagem360-lab-controleA.jpg",
    resumo: "Obtenção de modelos matemáticos a partir de ensaios na planta de nível e vazão do laboratório.",
    texto: ["A bolsista realiza ensaios na planta didática, estima modelos e projeta controladores a partir deles.", "O material também será usado nas aulas práticas da disciplina de controle."] },
  { slug: "qualidade-energia-industria", titulo: "Qualidade de energia em cargas industriais (exemplo)", area: "Sistemas Elétricos de Potência", coordenador: "Prof. Paulo Vieira (exemplo)", bolsistas: ["A selecionar"], programa: "PIBIC/CNPq", inicio: "2027-03-01", fim: "2028-02-29", foto: "imagem360-lab-industriais.jpg",
    resumo: "Medição e análise de harmônicos em cargas de uma indústria da região.",
    texto: ["O projeto vai medir distorções harmônicas e fator de potência em cargas industriais e propor soluções de correção.", "A seleção do bolsista será divulgada nas notícias do departamento."] },
  { slug: "inversor-monofasico", titulo: "Inversor monofásico com modulação senoidal (exemplo)", area: "Eletrônica de Potência", coordenador: "Prof. Daniel Reis (exemplo)", bolsistas: ["Rodrigo Faria (exemplo)"], programa: "PIP/UFOP", inicio: "2019-03-01", fim: "2020-02-29", foto: "imagem360-lab-controleB.jpg",
    resumo: "Projeto e montagem de um inversor de baixa potência para fins didáticos.",
    texto: ["O bolsista projetou, simulou e montou um inversor monofásico com modulação por largura de pulso senoidal.", "O protótipo passou a ser usado nas aulas de Eletrônica de Potência."] },
  { slug: "filtro-passivo-harmonicos", titulo: "Filtros passivos para mitigação de harmônicos (exemplo)", area: "Eletrônica de Potência", coordenador: "Prof. Sérgio Moura (exemplo)", bolsistas: ["Fernanda Rocha (exemplo)"], programa: "PIBIC/CNPq", inicio: "2006-03-01", fim: "2007-02-28", foto: "imagem360-lab-circuitos.jpg",
    resumo: "Dimensionamento e ensaio de filtros sintonizados em bancada.",
    texto: ["O trabalho comparou métodos de dimensionamento de filtros passivos sintonizados.", "Os filtros foram ensaiados com cargas não lineares em bancada."] }
];

export const tiposExtensao = ["Programa", "Projeto", "Curso"];
export const extensao = [
  { slug: "energia-nas-escolas", tipo: "Programa", titulo: "Energia nas Escolas (exemplo)", coordenador: "Prof. Paulo Vieira (exemplo)", inicio: "2024-03-01", fim: "2027-12-31", foto: "imagem360-lab-circuitos.jpg",
    resumo: "Programa que reúne ações de divulgação de eletricidade e eficiência energética em escolas de João Monlevade.",
    texto: ["O programa reúne projetos e cursos que levam a Engenharia Elétrica às escolas públicas da região.", "Estudantes do curso planejam oficinas, montam kits didáticos e acompanham professores da educação básica."] },
  { slug: "oficinas-robotica", tipo: "Projeto", programa: "energia-nas-escolas", titulo: "Oficinas de robótica para o ensino médio (exemplo)", coordenador: "Prof. Rui Campos (exemplo)", inicio: "2026-03-01", fim: "2026-12-31", foto: "imagem360-lab-digital-H304.jpg",
    resumo: "Oficinas mensais de robótica e programação com alunos de escolas estaduais.",
    texto: ["Os encontros acontecem no Laboratório de Eletrônica Digital, com kits de microcontroladores.", "Cada turma desenvolve um pequeno robô ao longo do semestre e apresenta o resultado na feira de ciências."] },
  { slug: "eficiencia-energetica-comunidade", tipo: "Projeto", programa: "energia-nas-escolas", titulo: "Eficiência energética na comunidade (exemplo)", coordenador: "Profa. Clara Neves (exemplo)", inicio: "2025-03-01", fim: "2026-06-30", foto: "imagem360-lab-industriais.jpg",
    resumo: "Diagnóstico do consumo de energia em escolas e entidades e propostas de economia.",
    texto: ["Os estudantes medem o consumo, analisam as contas de energia e propõem medidas simples de economia.", "Os relatórios são entregues às entidades atendidas."] },
  { slug: "laboratorio-aberto", tipo: "Projeto", titulo: "Laboratório Aberto (exemplo)", coordenador: "Prof. Sérgio Moura (exemplo)", inicio: "2026-04-01", fim: "2027-03-31", foto: "imagem360-lab-processamento-sinais.jpg",
    resumo: "Visitas guiadas aos laboratórios do DEELT para estudantes da região.",
    texto: ["Turmas de escolas visitam os laboratórios e participam de experimentos curtos conduzidos por estudantes do curso."] },
  { slug: "curso-arduino", tipo: "Curso", programa: "energia-nas-escolas", titulo: "Curso de Arduino para iniciantes (exemplo)", coordenador: "Prof. Bruno Costa (exemplo)", inicio: "2027-02-01", fim: "2027-03-31", foto: "matriz-exploracao.jpg",
    resumo: "Curso de 20 horas, aberto à comunidade, sobre eletrônica básica e programação de microcontroladores.",
    texto: ["O curso apresenta conceitos de eletrônica e programação com projetos práticos semanais.", "Não é preciso experiência prévia."] },
  { slug: "curso-nr10", tipo: "Curso", titulo: "Segurança em instalações elétricas (exemplo)", coordenador: "Prof. Tiago Lopes (exemplo)", inicio: "2025-05-01", fim: "2025-06-30", foto: "imagem360-lab-controleB.jpg",
    resumo: "Curso introdutório sobre segurança em eletricidade para trabalhadores da região.",
    texto: ["Curso com aulas expositivas e demonstrações práticas sobre riscos e prevenção em instalações elétricas."] },
  { slug: "curso-matlab", tipo: "Curso", titulo: "Introdução ao MATLAB para engenharia (exemplo)", coordenador: "Profa. Ana Martins (exemplo)", inicio: "2022-08-01", fim: "2022-09-30", foto: "matriz-simulador.jpg",
    resumo: "Curso de 16 horas para estudantes da região sobre programação e simulação.",
    texto: ["Curso introdutório com exercícios de programação, gráficos e simulação de sistemas simples."] }
];

export const gruposPesquisa = [
  { nome: "Grupo de Eletrônica de Potência e Energias Renováveis (exemplo)", lider: "Prof. Daniel Reis (exemplo)", area: "Eletrônica de Potência", linhas: ["Conversores para fontes renováveis", "Qualidade de energia", "Veículos elétricos"], href: "https://dgp.cnpq.br/dgp/" },
  { nome: "Grupo de Sistemas de Energia (exemplo)", lider: "Profa. Daniela Lima (exemplo)", area: "Sistemas Elétricos de Potência", linhas: ["Planejamento da distribuição", "Redes inteligentes", "Mercado de energia"], href: "https://dgp.cnpq.br/dgp/" },
  { nome: "Grupo de Controle e Automação (exemplo)", lider: "Profa. Ana Martins (exemplo)", area: "Sistemas de Controle", linhas: ["Controle robusto", "Identificação de sistemas", "Automação industrial"], href: "https://dgp.cnpq.br/dgp/" },
  { nome: "Grupo de Telecomunicações e Sinais (exemplo)", lider: "Prof. Marcos Prado (exemplo)", area: "Telecomunicações", linhas: ["Antenas e propagação", "Processamento de sinais", "Internet das coisas"], href: "https://dgp.cnpq.br/dgp/" },
  { nome: "Grupo de Sistemas Embarcados e Inteligência Artificial (exemplo)", lider: "Prof. Rui Campos (exemplo)", area: "Sistemas Eletrônicos", linhas: ["Sistemas embarcados", "Aprendizado de máquina", "Monitoramento de energia"], href: "https://dgp.cnpq.br/dgp/" }
];

export const publicacoes = [
  { ano: 2026, tipo: "Periódico", autores: "Souza, A.; Costa, B. (exemplo)", titulo: "Non-intrusive load monitoring with convolutional networks (exemplo)", veiculo: "Revista de Exemplo em Energia", href: "https://doi.org/" },
  { ano: 2026, tipo: "Conferência", autores: "Pereira, L.; Reis, D. (exemplo)", titulo: "Controle digital de conversor boost para MPPT (exemplo)", veiculo: "Congresso Brasileiro de Exemplo", href: "https://doi.org/" },
  { ano: 2025, tipo: "Periódico", autores: "Costa, M.; Alves, P.; Lima, D. (exemplo)", titulo: "Impacto de carregadores de veículos elétricos em alimentadores (exemplo)", veiculo: "Journal of Example Power Systems", href: "https://doi.org/" },
  { ano: 2025, tipo: "Conferência", autores: "Lima, R.; Prado, M. (exemplo)", titulo: "Antena impressa de baixo custo para LoRa (exemplo)", veiculo: "Simpósio de Exemplo em Telecomunicações", href: "https://doi.org/" },
  { ano: 2025, tipo: "Conferência", autores: "Martins, J.; Martins, A. (exemplo)", titulo: "Identificação de uma planta didática de nível (exemplo)", veiculo: "Congresso de Exemplo em Automática", href: "https://doi.org/" },
  { ano: 2024, tipo: "Periódico", autores: "Vieira, P.; Neves, C. (exemplo)", titulo: "Eficiência energética em escolas públicas (exemplo)", veiculo: "Revista de Exemplo em Extensão", href: "https://doi.org/" },
  { ano: 2024, tipo: "Conferência", autores: "Campos, R.; Costa, B. (exemplo)", titulo: "Ensino de sistemas digitais com FPGA (exemplo)", veiculo: "Congresso de Exemplo em Educação em Engenharia", href: "https://doi.org/" }
];

/* TCCs concluídos (só TCC 2; o TCC 1 é proposta e não entra), por ano.
 * pitch = vídeo de até 1 minuto (exemplo: ainda sem link); repositorio = link opcional para o Repositório Institucional. */
export const tccs = [
  { ano: 2026, aluno: "André Ribeiro (exemplo)", titulo: "Acionamento de motores de indução em simulação (exemplo)", orientador: "Prof. Bruno Costa (exemplo)", foto: "imagem360-lab-industriais.jpg", pitch: true, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2026, aluno: "Beatriz Gomes (exemplo)", titulo: "Previsão de preços de energia com redes neurais (exemplo)", orientador: "Profa. Daniela Lima (exemplo)", foto: "matriz-simulador.jpg", pitch: false, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2026, aluno: "Felipe Araújo (exemplo)", titulo: "Medidor de energia inteligente de baixo custo (exemplo)", orientador: "Prof. Bruno Costa (exemplo)", foto: "imagem360-lab-processamento-sinais.jpg", pitch: false, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2026, aluno: "Carla Mendonça (exemplo)", titulo: "Proteção de alimentadores com geração distribuída (exemplo)", orientador: "Prof. Paulo Vieira (exemplo)", foto: "imagem360-lab-circuitos.jpg", pitch: true, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2025, aluno: "Davi Rocha (exemplo)", titulo: "Filtro ativo de potência para cargas industriais (exemplo)", orientador: "Prof. Daniel Reis (exemplo)", foto: "imagem360-lab-controleB.jpg", pitch: true, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2025, aluno: "Gabriel Teixeira (exemplo)", titulo: "Veículo elétrico movido a energia solar (exemplo)", orientador: "Prof. Daniel Reis (exemplo)", foto: "imagem360-lab-circuitos.jpg", pitch: true, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2025, aluno: "Helena Duarte (exemplo)", titulo: "Antenas para redes de sensores no campus (exemplo)", orientador: "Prof. Marcos Prado (exemplo)", foto: "imagem360-lab-processamento-sinais.jpg", pitch: false, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2024, aluno: "Eduarda Nunes (exemplo)", titulo: "Display tátil para o ensino de braile (exemplo)", orientador: "Prof. Rui Campos (exemplo)", foto: "imagem360-lab-digital-H304.jpg", pitch: false, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2024, aluno: "Igor Mendes (exemplo)", titulo: "Automação de uma linha de produção didática (exemplo)", orientador: "Profa. Ana Martins (exemplo)", foto: "imagem360-lab-controleA.jpg", pitch: false, repositorio: "https://www.monografias.ufop.br/" },
  { ano: 2024, aluno: "Laura Fernandes (exemplo)", titulo: "Controle de nível em planta didática com CLP (exemplo)", orientador: "Profa. Ana Martins (exemplo)", foto: "imagem360-lab-controleA.jpg", pitch: true, repositorio: "https://www.monografias.ufop.br/" }
];
