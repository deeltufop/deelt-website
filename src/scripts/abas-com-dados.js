/*
 * Abas condicionais: começam escondidas e aparecem se alguma das abas da planilha
 * indicadas tiver linha vigente (entre "inicio" e "fim") com os filtros dados.
 * Marcação: <a hidden data-se-houver-dados='{"abas":["turmas"],"filtros":{"laboratorio":"..."}}'>.
 */
import { carregarAba } from "./planilha.js";
import { hojeIso } from "./formatos.js";
import { chave } from "./texto-planilha.js";

export async function mostrarAbasComDados() {
  const hoje = hojeIso();
  for (const link of document.querySelectorAll("[data-se-houver-dados]")) {
    try {
      const { abas, filtros } = JSON.parse(link.dataset.seHouverDados);
      const listas = await Promise.all(abas.map((aba) => carregarAba(aba).catch(() => [])));
      const tem = listas.flat().some((l) =>
        Object.entries(filtros).every(([k, v]) => chave(l[k]) === chave(v)) && (!l.inicio || l.inicio <= hoje) && (!l.fim || l.fim >= hoje));
      if (tem) link.hidden = false;
    } catch (erro) {
      console.warn("[abas] não foi possível verificar a aba", erro);
    }
  }
}
