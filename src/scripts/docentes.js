import { areasDocentes } from "../config/areas-docentes.js";
import { esc } from "./formatos.js";

const normalizar = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim();
const comparar = (a, b) => a.localeCompare(b, "pt-BR", { sensitivity: "base" });

export function corDaArea(area) {
  const nome = normalizar(area);
  return areasDocentes.find((item) => item.nomes.some((n) => normalizar(n) === nome))?.cor ?? "outra";
}

export function selecionarDocentes(linhas, texto, ordem) {
  const busca = normalizar(texto);
  return linhas
    .filter((p) => normalizar([p.nome, p.area, p.cargo, p.email, p.sala].join(" ")).includes(busca))
    .sort((a, b) => {
      if (ordem === "area") {
        const areaA = a.area || "Sem área informada";
        const areaB = b.area || "Sem área informada";
        return comparar(areaA, areaB) || comparar(a.nome, b.nome);
      }
      return comparar(a.nome, b.nome);
    });
}

export function montarDocentes(el, linhas, cardPessoa) {
  const form = document.querySelector("#filtro-docentes");
  const resultado = document.createElement("div");
  el.replaceChildren(resultado);
  const aplicar = () => {
    const texto = form.elements.texto.value;
    const ordem = form.elements.ordem.value;
    const selecionados = selecionarDocentes(linhas, texto, ordem);
    const abertos = new Map(Array.from(resultado.querySelectorAll("details"), (item) => [item.dataset.area, item.open]));

    if (!selecionados.length) {
      resultado.innerHTML = `<p class="lista-vazia">${linhas.length ? "Nenhum docente encontrado." : "Nenhuma pessoa cadastrada."}</p>`;
    } else if (ordem === "nome") {
      resultado.innerHTML = `<div class="grade-pessoas">${selecionados.map((p) => cardPessoa(p, p.cargo, true)).join("")}</div>`;
    } else {
      const grupos = new Map();
      for (const pessoa of selecionados) {
        const area = pessoa.area || "Sem área informada";
        if (!grupos.has(area)) grupos.set(area, []);
        grupos.get(area).push(pessoa);
      }
      resultado.innerHTML = Array.from(grupos, ([area, pessoas]) => `
        <details class="grupo-docentes" data-area="${esc(area)}"${abertos.get(area) !== false || texto.trim() ? " open" : ""}>
          <summary class="area-cor area-${corDaArea(area)}">${esc(area)} <span>(${pessoas.length})</span></summary>
          <div class="grade-pessoas">${pessoas.map((p) => cardPessoa(p, p.cargo, true)).join("")}</div>
        </details>`).join("");
    }
  };
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("input", aplicar);
  form.addEventListener("change", aplicar);
  aplicar();
}
