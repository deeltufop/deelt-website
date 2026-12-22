/*
 * Mapa do site — FONTE ÚNICA (equivale à aba "mapa-site" do plano).
 * Daqui saem: menu do topo, submenus, menu lateral, breadcrumb, menu do celular
 * e as páginas geradas por modelo (src/pages/[...caminho].astro).
 *
 * Campos de cada página:
 *   id, rotulo, caminho (relativo à raiz, com "/" no fim)
 *   modelo   → página gerada a partir de um modelo (src/modelos/). Sem modelo = arquivo próprio em src/pages/.
 *   props    → parâmetros do modelo (ex.: filtro da planilha)
 *   fonte    → "estatico" | "planilha" | "drive"  (legenda do plano)
 *   wip      → texto curto do que falta decidir (mostra a faixa "Em construção")
 *   subpaginas → páginas dentro desta (laboratórios, cursos); mostrarSubpaginas = aparecem no menu lateral e no submenu do topo
 */
import { colegiados, secoesColegiado } from "./colegiados.js";
import { laboratorios, paginaDoTipo } from "../data/laboratorios.js";
import { cursos, caminhoCurso } from "./cursos.js";
import { secoesAluno } from "../data/area-aluno.js";

/* Abas que todo laboratório com "slug" tem (src/data/laboratorios.js). */
export const secoesLaboratorio = [
  { id: "sobre", rotulo: "Sobre", sufixo: "" },
  { id: "normas", rotulo: "Normas e funcionamento", sufixo: "normas/" },
  { id: "equipe", rotulo: "Equipe", sufixo: "equipe/" },
  // Só aparece quando o laboratório tem aula ou monitoria vigente nas abas "turmas"/"monitorias" da planilha.
  { id: "horarios", rotulo: "Horários e monitoria", sufixo: "horarios/", seHouverDados: ["turmas", "monitorias"] }
];

/** Subpáginas (uma por laboratório com slug) de um tipo: gera menu, breadcrumb e abas. */
const subpaginasLaboratorio = (tipo) => laboratorios.filter((l) => l.tipo === tipo && l.slug).map((l) => {
  const caminho = `${paginaDoTipo[tipo]}${l.slug}/`;
  return { id: l.slug, rotulo: l.nome, caminho, abas: secoesLaboratorio.map(({ id, rotulo, sufixo, seHouverDados }) => ({
    id, rotulo, caminho: `${caminho}${sufixo}`,
    ...(seHouverDados ? { seHouverDados: { abas: seHouverDados, filtros: { laboratorio: l.nome } } } : {})
  })) };
});

export const navegacao = [
  { id: "inicio", rotulo: "Início", caminho: "" },
  {
    id: "departamento", rotulo: "Departamento", caminho: "departamento/",
    filhos: [
      { id: "historia", rotulo: "História", caminho: "departamento/historia/", fonte: "estatico" },
      { id: "chefia-secretaria", rotulo: "Chefia e secretaria", caminho: "departamento/chefia-e-secretaria/", fonte: "planilha",
        wip: "Pessoas de exemplo. Preencher a aba funcoes da planilha (órgãos \"Chefia DEELT\" e \"Secretaria DEELT\")." },
      { id: "tecnicos", rotulo: "Técnicos", caminho: "departamento/tecnicos/", fonte: "planilha",
        modelo: "pessoas", props: { vinculo: "Técnico", titulo: "Equipe técnica e administrativa" } },
      { id: "docentes", rotulo: "Docentes", caminho: "departamento/docentes/", fonte: "planilha",
        modelo: "pessoas", props: { vinculo: "Docente", titulo: "Docentes" } },
      { id: "infraestrutura", rotulo: "Infraestrutura", caminho: "departamento/infraestrutura/", fonte: "estatico",
        modelo: "laboratorios", props: { tipo: "ensino", titulo: "Laboratórios de ensino" },
        subpaginas: subpaginasLaboratorio("ensino") },
      // Grades de todos os laboratórios numa página só (abas "turmas" e "monitorias" da planilha).
      { id: "horarios-laboratorios", rotulo: "Horários dos laboratórios", caminho: "departamento/horarios-laboratorios/", fonte: "planilha" }
    ]
  },
  {
    id: "ensino", rotulo: "Ensino", caminho: "ensino/",
    filhos: [
      { id: "graduacao", rotulo: "Graduação", caminho: "ensino/graduacao/", fonte: "estatico",
        // Um submenu por curso — gerado a partir de config/cursos.js (não editar aqui).
        mostrarSubpaginas: true,
        subpaginas: cursos.map((c) => ({
          id: c.slug, rotulo: c.rotulo, caminho: caminhoCurso(c), wip: c.wip,
          ...(c.abas ? { abas: c.abas.map((a) => ({ id: a.id, rotulo: a.rotulo, caminho: `${caminhoCurso(c)}${a.sufixo}` })) } : {})
        })) },
      { id: "pos-graduacao", rotulo: "Pós-graduação", caminho: "ensino/pos-graduacao/", fonte: "estatico" }
    ]
  },
  {
    id: "pesquisa", rotulo: "Pesquisa", caminho: "pesquisa/",
    filhos: [
      { id: "iniciacao-cientifica", rotulo: "Iniciação científica", caminho: "pesquisa/iniciacao-cientifica/", fonte: "planilha",
        modelo: "catalogo", props: { secao: "Iniciação científica" }, wip: "Campos da planilha (aba catalogo) ainda são uma proposta." },
      { id: "grupos", rotulo: "Grupos de pesquisa", caminho: "pesquisa/grupos/", fonte: "planilha",
        modelo: "catalogo", props: { secao: "Grupo de pesquisa" }, wip: "Campos da planilha (aba catalogo) ainda são uma proposta." },
      { id: "publicacoes", rotulo: "Publicações", caminho: "pesquisa/publicacoes/", fonte: "planilha",
        modelo: "catalogo", props: { secao: "Publicação" }, wip: "Campos da planilha (aba catalogo) ainda são uma proposta." },
      { id: "laboratorios", rotulo: "Laboratórios", caminho: "pesquisa/laboratorios/", fonte: "estatico",
        modelo: "laboratorios", props: { tipo: "pesquisa", titulo: "Laboratórios de pesquisa" },
        wip: "Lista de laboratórios de pesquisa a definir.",
        subpaginas: subpaginasLaboratorio("pesquisa") }
    ]
  },
  {
    id: "extensao", rotulo: "Extensão", caminho: "extensao/",
    filhos: [
      { id: "editais", rotulo: "Editais", caminho: "extensao/editais/", fonte: "planilha",
        modelo: "catalogo", props: { secao: "Edital" }, wip: "Campos da planilha (aba catalogo) ainda são uma proposta." },
      { id: "projetos", rotulo: "Projetos", caminho: "extensao/projetos/", fonte: "planilha",
        modelo: "catalogo", props: { secao: "Projeto de extensão" }, wip: "Campos da planilha (aba catalogo) ainda são uma proposta." },
      { id: "links", rotulo: "Links", caminho: "extensao/links/", fonte: "planilha",
        modelo: "catalogo", props: { secao: "Link de extensão" }, wip: "Campos da planilha (aba catalogo) ainda são uma proposta." }
    ]
  },
  {
    id: "colegiados", rotulo: "Colegiados", caminho: "colegiados/",
    // Gerado a partir de config/colegiados.js — não editar aqui.
    filhos: colegiados.map((c) => ({
      id: c.slug, rotulo: c.sigla, caminho: `colegiados/${c.slug}/`, fonte: "planilha",
      abas: secoesColegiado.map((s) => ({ id: s.id, rotulo: s.rotulo, caminho: `colegiados/${c.slug}/${s.caminho}` }))
    }))
  },
  {
    id: "comunicacao", rotulo: "Comunicação", caminho: "comunicacao/",
    filhos: [
      { id: "noticias", rotulo: "Notícias", caminho: "comunicacao/noticias/", fonte: "planilha" },
      { id: "eventos", rotulo: "Eventos", caminho: "comunicacao/eventos/", fonte: "planilha" }
    ]
  },
  { id: "contatos", rotulo: "Contatos", caminho: "contatos/", fonte: "estatico" },
  // Índice de links para o estudante (dados em src/data/area-aluno.js). Último item do menu, como no DECSI.
  // A primeira página tem o mesmo caminho do grupo (não gera redirecionamento).
  {
    id: "area-do-aluno", rotulo: "Área do Aluno", caminho: "area-do-aluno/",
    filhos: [
      { id: "aluno-visao-geral", rotulo: "Visão geral", caminho: "area-do-aluno/", fonte: "estatico", wip: "Link do Moodle a definir." },
      { id: "calendario-academico", rotulo: "Calendário acadêmico", caminho: "area-do-aluno/calendario-academico/", fonte: "estatico",
        wip: "Datas transcritas do PDF da Prograd (2027). Conferir antes de publicar." },
      ...secoesAluno.map((s) => ({ id: s.id, rotulo: s.titulo, caminho: `area-do-aluno/${s.id}/`, fonte: "estatico",
        modelo: "areaAluno", props: { secao: s.id }, ...(s.wip ? { wip: s.wip } : {}) }))
    ]
  }
];

/** Todas as páginas em lista plana, com o grupo (item do menu do topo) de cada uma. */
export const paginas = navegacao.flatMap((grupo) =>
  grupo.filhos ? grupo.filhos.map((pagina) => ({ ...pagina, grupo })) : [{ ...grupo, grupo }]
);

/** Seções da aba "catalogo" da planilha (lista suspensa), derivadas do menu. */
export const secoesCatalogo = paginas.filter((p) => p.modelo === "catalogo").map((p) => p.props.secao);

/** Endereço do item do topo: a primeira subpágina, quando houver. */
export const destinoDoGrupo = (grupo) => (grupo.filhos?.[0]?.caminho ?? grupo.caminho);

export const buscarGrupo = (id) => navegacao.find((g) => g.id === id);

/**
 * Localiza uma página pelo caminho. Devolve { grupo, pagina, aba }.
 * "subpagina" identifica páginas dentro de uma seção, como um laboratório.
 */
export function localizar(caminho) {
  for (const grupo of navegacao) {
    if (!grupo.filhos && grupo.caminho === caminho) return { grupo, pagina: grupo };
    for (const pagina of grupo.filhos ?? []) {
      if (pagina.caminho === caminho) return { grupo, pagina, aba: pagina.abas?.[0] };
      const aba = pagina.abas?.find((a) => a.caminho === caminho);
      if (aba) return { grupo, pagina, aba };
      for (const subpagina of pagina.subpaginas ?? []) {
        if (!subpagina.abas && subpagina.caminho === caminho) return { grupo, pagina, subpagina };
        const abaSubpagina = subpagina.abas?.find((a) => a.caminho === caminho);
        if (abaSubpagina) return { grupo, pagina, subpagina, aba: abaSubpagina };
      }
    }
  }
  throw new Error(`Página fora do mapa do site (src/config/navegacao.js): "${caminho}"`);
}
