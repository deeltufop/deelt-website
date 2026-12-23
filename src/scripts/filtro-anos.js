/*
 * Filtro das listas agrupadas por ano (TCCs, Publicações).
 * Marcação esperada:
 *   form[data-filtro-anos]   campos: input name="texto" (busca) e selects com name = atributo do item (ex.: "ano", "orientador")
 *   details[data-grupo-ano]  um por ano; só o mais recente começa aberto
 *   [data-item]              cada item, com data-ano, data-<campo> e data-busca (texto já normalizado com chave())
 *   [data-filtro-vazio]      mensagem de "nenhum resultado"
 * Sem JavaScript, o formulário fica escondido e a lista aparece por ano, normalmente.
 */
import { chave } from "./texto-planilha.js";

export function iniciarFiltroAnos(raiz = document) {
  const form = raiz.querySelector("form[data-filtro-anos]");
  if (!form) return;
  const grupos = [...raiz.querySelectorAll("details[data-grupo-ano]")];
  const itens = [...raiz.querySelectorAll("[data-item]")];
  const vazio = raiz.querySelector("[data-filtro-vazio]");
  const abertoNoInicio = new Map(grupos.map((g) => [g, g.open]));
  form.hidden = false;

  function aplicar() {
    const texto = chave(form.elements.namedItem("texto")?.value);
    const selecoes = [...form.querySelectorAll("select")].filter((s) => s.value).map((s) => [s.name, s.value]);
    const ativo = Boolean(texto) || selecoes.length > 0;
    itens.forEach((item) => {
      item.hidden = (texto && !item.dataset.busca.includes(texto)) || selecoes.some(([campo, valor]) => item.dataset[campo] !== valor);
    });
    let visiveis = 0;
    grupos.forEach((g) => {
      const n = g.querySelectorAll("[data-item]:not([hidden])").length;
      visiveis += n;
      g.hidden = n === 0;
      g.open = ativo ? true : abertoNoInicio.get(g);
    });
    if (vazio) vazio.hidden = visiveis > 0;
  }
  form.addEventListener("input", aplicar);
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(aplicar));
}
