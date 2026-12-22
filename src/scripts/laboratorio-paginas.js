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
  // A equipe vem da planilha (aba funcoes, órgão = nome do laboratório).
  return { documentos: laboratorio.documentos ?? [], ficticio: false };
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
