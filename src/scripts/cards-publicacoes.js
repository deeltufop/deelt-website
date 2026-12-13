import { esc, dataCurta, partesData } from "./formatos.js";
import { sim } from "./planilha.js";

const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
const url = (caminho) => `${base}${caminho}`;

export async function carregarPublicacoes(tipo) {
  const resposta = await fetch(url(`dados/publicacoes/${tipo}.json`), { cache: "no-cache" });
  if (!resposta.ok) throw new Error(`Publicações ${tipo}: HTTP ${resposta.status}`);
  return resposta.json();
}

export const cardNoticia = (n) => `
  <article class="card-noticia">
    <div class="card-noticia-topo"><span class="etiqueta">${esc(n.origem)}</span>${sim(n.destaque) ? '<span class="etiqueta etiqueta-destaque">Destaque</span>' : ""}</div>
    <h3><a href="${url(`comunicacao/noticias/${encodeURIComponent(n.id)}/`)}">${esc(n.titulo)}</a></h3>
    ${n.resumo ? `<p>${esc(n.resumo)}</p>` : ""}
    <p class="card-meta"><time datetime="${n.data}">${dataCurta(n.data)}</time>${n.autor ? ` · ${esc(n.autor)}` : ""}</p>
  </article>`;

export const cardEvento = (e) => {
  const p = partesData(e.data_inicio);
  const periodo = e.data_fim && e.data_fim !== e.data_inicio ? `${dataCurta(e.data_inicio)} a ${dataCurta(e.data_fim)}` : dataCurta(e.data_inicio);
  return `
  <article class="card-evento">
    <div class="data-bloco"><strong>${p.dia}</strong><span>${p.mes}</span><small>${p.ano}</small></div>
    <div>
      <span class="etiqueta">${esc(e.origem)}</span>
      <h3><a href="${url(`comunicacao/eventos/${encodeURIComponent(e.id)}/`)}">${esc(e.titulo)}</a></h3>
      <p class="card-meta">${periodo}${e.horario ? ` · ${esc(e.horario)}` : ""}${e.local ? ` · ${esc(e.local)}` : ""}</p>
      ${e.resumo ? `<p>${esc(e.resumo)}</p>` : ""}
      ${e.link_inscricao ? `<a class="link-seta" href="${esc(e.link_inscricao)}">Inscrição ↗</a>` : ""}
      <a class="link-seta" href="${url(`comunicacao/eventos/${encodeURIComponent(e.id)}/`)}">Mais informações →</a>
    </div>
  </article>`;
};
