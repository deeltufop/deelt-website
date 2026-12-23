/*
 * Colegiados — FONTE ÚNICA.
 * Cada registro gera, sozinho, todas as páginas /colegiados/<slug>/<seção>/,
 * a entrada no menu e as listas da planilha do colegiado (planilha-colegiado.js).
 * Para criar um colegiado novo: acrescente um registro aqui. Nenhuma página é copiada.
 * Os demais colegiados (CO_1…CO_4 do plano) ainda não foram definidos — ver plan/plan.md.
 */

/** Seções que todo colegiado tem (abas do wireframe "Colegiados"). */
export const secoesColegiado = [
  { id: "noticias", rotulo: "Notícias", caminho: "" },
  { id: "documentos", rotulo: "Documentos", caminho: "documentos/" },
  { id: "integrantes", rotulo: "Integrantes", caminho: "integrantes/" },
  { id: "reunioes", rotulo: "Reuniões", caminho: "reunioes/" },
  { id: "formularios", rotulo: "Formulários", caminho: "formularios/" },
  { id: "atendimento", rotulo: "Atendimento", caminho: "atendimento/" }
];

/** Texto padrão sobre o NDE (cada curso tem o seu NDE, dentro do respectivo colegiado). */
export const textoNDE = "O Núcleo Docente Estruturante (NDE) é o grupo de professores do curso responsável por acompanhar a concepção, a consolidação e a atualização contínua do Projeto Pedagógico do Curso (PPC). Cabe ao NDE zelar pela coerência entre o currículo e o perfil do egresso, propor melhorias na matriz curricular e acompanhar a integração entre ensino, pesquisa e extensão, conforme a Resolução CONAES nº 1/2010.";

export const colegiados = [
  {
    slug: "coee",
    sigla: "COEE",
    nome: "Colegiado do Curso de Engenharia Elétrica",
    descricao: "O Colegiado acompanha a organização acadêmica do curso, delibera sobre seus assuntos e reúne representantes docentes e discentes.",
    /*
     * Planilha preenchida pela secretaria do colegiado (Google). Enquanto o ID estiver vazio, o site usa o
     * .xlsx do repositório. Nos dois casos, integrantes, documentos e atendimento são atualizados a cada push.
     */
    planilha: { googleSheetId: "", arquivo: "planilha/base-coee.xlsx" },
    textoReunioes: "O Colegiado se reúne ordinariamente uma vez por mês. Em casos excepcionais, pode ser convocada reunião extraordinária. Datas e horários podem sofrer alterações.",
    // Órgãos cujos integrantes aparecem na página "Integrantes" deste colegiado (aba "integrantes" da planilha).
    // "descricao" (opcional) aparece acima da lista. Para um novo colegiado, copie o texto do NDE.
    orgaosIntegrantes: [
      { orgao: "COEE", titulo: "Membros do Colegiado", descricao: "O Colegiado é formado por representantes docentes dos departamentos que oferecem disciplinas para o curso, representantes discentes e um representante técnico-administrativo do Departamento de Engenharia Elétrica." },
      { orgao: "NDE", titulo: "Núcleo Docente Estruturante (NDE)", descricao: textoNDE }
    ],
    /*
     * Categorias da página "Documentos" (sanfona). O id vira âncora (#tcc) e
     * o rótulo é o valor da coluna "assunto" da aba "documentos" da planilha.
     * "orientacao" e "regras" são texto fixo (regras: resumo das resoluções do COEE); os arquivos vêm da planilha.
     * pagina: "reunioes" mostra os documentos na página Reuniões, e não em Documentos.
     */
    categoriasDocumentos: [
      {
        id: "tcc", rotulo: "TCC", codigo: "ELT598 e ATV600",
        orientacao: "Converse com um possível orientador, escolha o tema e confirme os requisitos de matrícula. Acompanhe os prazos do semestre e, após a aprovação, providencie a folha de aprovação, a ficha catalográfica e o depósito da versão final no BDTCC.",
        regras: [
          "O trabalho é individual e orientado por um professor efetivo do DEELT.",
          "Para cursar Projeto em Engenharia Elétrica é preciso ter integralizado 2.300 horas e ter sido aprovado em EAD707 (Comunicação e Expressão) e ELT458 (Metodologia da Pesquisa).",
          "A carta de aceite do orientador deve chegar ao COEE até o 15º dia útil do semestre da matrícula em Projeto em Engenharia Elétrica.",
          "Depois da defesa, há até 15 dias corridos para entregar a versão corrigida."
        ]
      },
      {
        id: "estagio", rotulo: "Estágio", codigo: "ATV500",
        orientacao: "Organize e envie a documentação (plano de atividades, termo de compromisso e dados da concedente) antes do início das atividades. Aguarde a aprovação para começar.",
        regras: [
          "Obrigatório, currículo 1: a partir de 1.800 horas integralizadas.",
          "Obrigatório, currículo 2: a partir de 2.000 horas integralizadas, sendo 200 de extensão (ATV300) e 1.800 nas demais atividades e disciplinas.",
          "A carga mínima é de 160 horas, em um ou mais estágios de pelo menos 60 horas cada.",
          "Não obrigatório: exige aprovação em ELT552, ELT341 e CSI030 e coeficiente de rendimento de pelo menos 3,0 no semestre anterior.",
          "Peça a declaração de aptidão, por e-mail, ao coordenador de estágio."
        ]
      },
      {
        id: "extensao", rotulo: "Extensão", codigo: "ATV300",
        orientacao: "Orientações para registro das atividades de extensão curricularizadas."
      },
      {
        id: "atividades-extracurriculares", rotulo: "Atividades extracurriculares", codigo: "ATV100",
        orientacao: "Solicite a análise e o registro de atividades complementares com certificado ou declaração que informe período e carga horária.",
        regras: [
          "São necessárias 75 horas para concluir o curso."
        ]
      },
      {
        id: "aproveitamento", rotulo: "Aproveitamento de estudos", codigo: "",
        orientacao: "Peça análise de equivalência de disciplinas cursadas em outra instituição ou curso, com histórico oficial e ementas.",
        regras: [
          "O conteúdo e a carga horária devem ser compatíveis em pelo menos 75%.",
          "Não é concedido para disciplina em que o aluno já foi reprovado no curso.",
          "Disciplina isolada feita em outra instituição durante o curso precisa de autorização prévia do COEE; podem ser aproveitadas no máximo três.",
          "O requerimento, com histórico e programas das disciplinas, é entregue à Seção de Ensino."
        ]
      },
      {
        id: "enfase", rotulo: "Concessão de ênfase", codigo: "",
        orientacao: "Verifique os requisitos curriculares da ênfase antes de solicitar o registro.",
        regras: [
          "A ênfase é opcional e pode ser em Sistemas Elétricos de Potência, Sistemas de Controle ou Sistemas de Telecomunicações.",
          "São 365 horas na mesma área: cinco disciplinas eletivas (300 h), Projeto em Engenharia Elétrica (30 h) e TCC (35 h).",
          "O pedido é enviado ao COEE com a declaração do orientador e a cópia da ata de defesa."
        ]
      },
      {
        id: "requerimentos", rotulo: "Requerimentos gerais", codigo: "",
        orientacao: "Para pedidos que não têm formulário próprio, use o requerimento padrão. Os requerimentos são enviados à Seção de Ensino do ICEA."
      },
      { id: "colegiado-nde", rotulo: "Colegiado e NDE", codigo: "", orientacao: "", pagina: "reunioes" }
    ]
  }
];

/** Órgãos do departamento na aba "funcoes" da planilha do DEELT (os do colegiado ficam na planilha dele). */
export const orgaosDepartamento = ["Chefia DEELT", "Secretaria DEELT"];

/** Origens possíveis de notícias e eventos. */
export const origens = ["DEELT", ...colegiados.map((c) => c.sigla)];
