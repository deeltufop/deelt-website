/* Conteúdo ESTÁTICO de Ensino > Graduação (aproveitado do site antigo do COEE). */
const acervoDisciplinas = "https://drive.google.com/drive/folders/1LuVBmyiDNib__B-bV4F6dTpi_JRhNQJ7";

export const graduacao = {
  intro: "O curso de Engenharia Elétrica é ofertado pelo Instituto de Ciências Exatas e Aplicadas (ICEA), no campus de João Monlevade da Universidade Federal de Ouro Preto.",
  topicos: [
    { id: "matriz", titulo: "Matriz curricular", texto: "Organização das disciplinas, pré-requisitos e estrutura curricular do curso.", link: acervoDisciplinas, rotuloLink: "Acervo de matrizes e programas", wip: "Confirmar a versão vigente. Avaliar integrar a matriz curricular interativa." },
    { id: "ppc", titulo: "Projeto Pedagógico do Curso (PPC)", texto: "Objetivos, perfil do egresso e diretrizes de formação.", link: "", rotuloLink: "", wip: "Link do PPC vigente a definir." },
    { id: "ementas", titulo: "Programas das disciplinas", texto: "Ementas e conteúdos programáticos.", link: acervoDisciplinas, rotuloLink: "Acervo de matrizes e programas", wip: "" },
    { id: "colegiado", titulo: "Colegiado do curso", texto: "TCC, estágio, atividades e demais solicitações acadêmicas ficam na página do COEE.", interno: "colegiados/coee/documentos/", rotuloLink: "Documentos do COEE", wip: "" }
  ]
};
