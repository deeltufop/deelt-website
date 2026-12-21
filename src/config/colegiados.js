/*
 * Colegiados — FONTE ÚNICA.
 * Cada registro gera, sozinho, todas as páginas /colegiados/<slug>/<seção>/,
 * a entrada no menu e as opções "origem"/"órgão" da planilha.
 * Para criar um colegiado novo: acrescente um registro aqui. Nenhuma página é copiada.
 * Os demais colegiados (CO_1…CO_4 do plano) ainda não foram definidos — ver plan/plan.md.
 */

/** Seções que todo colegiado tem (abas do wireframe "Colegiados"). */
export const secoesColegiado = [
  { id: "noticias", rotulo: "Notícias", caminho: "" },
  { id: "documentos", rotulo: "Documentos", caminho: "documentos/" },
  { id: "integrantes", rotulo: "Integrantes", caminho: "integrantes/" },
  { id: "reunioes", rotulo: "Reuniões", caminho: "reunioes/" },
  { id: "formularios", rotulo: "Formulários", caminho: "formularios/" }
];

/** Texto padrão sobre o NDE (cada curso tem o seu NDE, dentro do respectivo colegiado). */
export const textoNDE = "O Núcleo Docente Estruturante (NDE) é o grupo de professores do curso responsável por acompanhar a concepção, a consolidação e a atualização contínua do Projeto Pedagógico do Curso (PPC). Cabe ao NDE zelar pela coerência entre o currículo e o perfil do egresso, propor melhorias na matriz curricular e acompanhar a integração entre ensino, pesquisa e extensão, conforme a Resolução CONAES nº 1/2010.";

export const colegiados = [
  {
    slug: "coee",
    sigla: "COEE",
    nome: "Colegiado do Curso de Engenharia Elétrica",
    descricao: "O Colegiado acompanha a organização acadêmica do curso, delibera sobre seus assuntos e reúne representantes docentes e discentes.",
    // Órgãos cujos integrantes aparecem na página "Integrantes" deste colegiado (aba "funcoes" da planilha).
    // "descricao" (opcional) aparece acima da lista. Para um novo colegiado, copie o texto do NDE.
    orgaosIntegrantes: [
      { orgao: "COEE", titulo: "Membros do Colegiado" },
      { orgao: "NDE", titulo: "Núcleo Docente Estruturante (NDE)", descricao: textoNDE }
    ],
    /*
     * Categorias da página "Documentos" (sanfona). O id vira âncora (#tcc) e
     * o rótulo é o valor da coluna "categoria" da aba "documentos" da planilha.
     * "orientacao" é texto fixo; os arquivos vêm da planilha.
     */
    categoriasDocumentos: [
      {
        id: "tcc", rotulo: "TCC", codigo: "ELT598 e ATV600",
        orientacao: "Converse com um possível orientador, escolha o tema e confirme os requisitos de matrícula. Acompanhe os prazos do semestre e, após a aprovação, providencie a folha de aprovação, a ficha catalográfica e o depósito da versão final no BDTCC.",
        wip: "Confirmar códigos ELT598/ATV600 e revisar o texto de orientação."
      },
      {
        id: "estagio", rotulo: "Estágio", codigo: "código a definir",
        orientacao: "Organize e envie a documentação (plano de atividades, termo de compromisso e dados da concedente) antes do início das atividades. Aguarde a aprovação para começar.",
        wip: "Código da atividade de estágio (ATVXXX no plano) a definir."
      },
      {
        id: "extensao", rotulo: "Extensão", codigo: "ATV300",
        orientacao: "Orientações para registro das atividades de extensão curricularizadas.",
        wip: "Texto de orientação a escrever."
      },
      {
        id: "atividades-extracurriculares", rotulo: "Atividades extracurriculares", codigo: "ATV075",
        orientacao: "Solicite a análise e o registro de atividades complementares com certificado ou declaração que informe período e carga horária.",
        wip: "Plano diz ATV075; o site antigo do COEE dizia ATV100. Confirmar."
      },
      {
        id: "aproveitamento", rotulo: "Aproveitamento de estudos", codigo: "",
        orientacao: "Peça análise de equivalência de disciplinas cursadas em outra instituição ou curso, com histórico oficial e ementas.",
        wip: "Veio do site antigo do COEE; não estava no plano. Confirmar se fica."
      },
      {
        id: "enfase", rotulo: "Concessão de ênfase", codigo: "",
        orientacao: "Verifique os requisitos curriculares da ênfase antes de solicitar o registro.",
        wip: "Veio do site antigo do COEE; não estava no plano. Confirmar se fica."
      }
    ]
  }
];

/** Órgãos que podem aparecer na aba "funcoes" (lista suspensa da planilha). */
export const orgaos = [...colegiados.map((c) => c.sigla), "NDE", "Chefia DEELT", "Secretaria DEELT"];

/** Origens possíveis de notícias, eventos e documentos (lista suspensa da planilha). */
export const origens = ["DEELT", ...colegiados.map((c) => c.sigla)];
