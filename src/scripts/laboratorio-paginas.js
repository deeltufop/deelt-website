/*
 * Páginas de cada laboratório (uma por aba), para getStaticPaths.
 * Laboratórios com "exemplo" usam o conjunto fictício correspondente;
 * os demais montam o conteúdo a partir do próprio registro.
 */
import { paginas } from "../config/navegacao.js";
import { laboratorios } from "../data/laboratorios.js";
import * as exemploDigital from "../data/laboratorio-digital-exemplo.js";

const exemplos = { digital: exemploDigital };

/** Conteúdo das abas de um laboratório. */
export function conteudoLaboratorio(laboratorio) {
  if (laboratorio.exemplo) {
    const exemplo = exemplos[laboratorio.exemplo];
    if (!exemplo) throw new Error(`Conteúdo de exemplo não encontrado: ${laboratorio.exemplo}`);
    return { ...exemplo, ficticio: true };
  }
  const equipe = [
    { titulo: "Coordenação", pessoas: laboratorio.coordenador ? [{ nome: laboratorio.coordenador, funcao: "Coordenação do laboratório" }] : [] },
    { titulo: "Técnicos", pessoas: (laboratorio.tecnicos || "").split(/\s*(?:,|;| e )\s*/).filter(Boolean).map((nome) => ({ nome, funcao: "Apoio técnico" })) }
  ].filter((grupo) => grupo.pessoas.length);
  return { documentos: laboratorio.documentos ?? [], equipe, utilizacao: laboratorio.utilizacao ?? [], monitoria: laboratorio.monitoria ?? null, ficticio: false };
}

/** Rotas de todas as abas dos laboratórios de uma página do mapa (ex.: "infraestrutura"). */
export function rotasLaboratorios(paginaId) {
  const pagina = paginas.find((p) => p.id === paginaId);
  return (pagina?.subpaginas ?? []).flatMap((subpagina) => {
    const laboratorio = laboratorios.find((l) => l.slug === subpagina.id);
    if (!laboratorio) throw new Error(`Laboratório não encontrado: ${subpagina.id}`);
    const conteudo = conteudoLaboratorio(laboratorio);
    return subpagina.abas.map((aba) => ({
      params: { laboratorio: aba.caminho.replace(pagina.caminho, "").replace(/\/$/, "") },
      props: { laboratorio, aba, conteudo }
    }));
  });
}
