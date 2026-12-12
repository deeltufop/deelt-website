/*
 * Listas alimentadas pela planilha. Um único lugar define como cada tipo de
 * registro aparece (card de notícia, de pessoa, de documento...).
 * O componente <ListaPlanilha> cria o contêiner; este script preenche.
 */
import { carregarAba, sim } from "./planilha.js";
import { esc, dataCurta, partesData, hojeIso, idPublicacao, urlFoto } from "./formatos.js";
import { corDaArea, montarDocentes } from "./docentes.js";

const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
const url = (caminho) => `${base}${caminho}`;

const AVATAR = '<svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="33" r="16"/><path d="M17 86c1-20 13-31 31-31s30 11 31 31"/></svg>';

const filtrar = (linhas, filtros = {}) =>
  linhas.filter((l) => Object.entries(filtros).every(([k, v]) => (Array.isArray(v) ? v.includes(l[k]) : l[k] === v)));

const porData = (campo) => (a, b) => (b[campo] || "").localeCompare(a[campo] || "");

/* ---------- Modelos de card ---------- */

const card = {
  noticias: (n) => `
    <article class="card-noticia">
      <div class="card-noticia-topo"><span class="etiqueta">${esc(n.origem)}</span>${sim(n.destaque) ? '<span class="etiqueta etiqueta-destaque">Destaque</span>' : ""}</div>
      <h3><a href="${url(`comunicacao/noticia/?id=${encodeURIComponent(idPublicacao(n))}`)}">${esc(n.titulo)}</a></h3>
      ${n.resumo ? `<p>${esc(n.resumo)}</p>` : ""}
      <p class="card-meta"><time datetime="${n.data}">${dataCurta(n.data)}</time>${n.autor ? ` · ${esc(n.autor)}` : ""}</p>
    </article>`,

  eventos: (e) => {
    const p = partesData(e.data_inicio);
    const periodo = e.data_fim && e.data_fim !== e.data_inicio ? `${dataCurta(e.data_inicio)} a ${dataCurta(e.data_fim)}` : dataCurta(e.data_inicio);
    return `
    <article class="card-evento">
      <div class="data-bloco"><strong>${p.dia}</strong><span>${p.mes}</span><small>${p.ano}</small></div>
      <div>
        <span class="etiqueta">${esc(e.origem)}</span>
        <h3>${esc(e.titulo)}</h3>
        <p class="card-meta">${periodo}${e.horario ? ` · ${esc(e.horario)}` : ""}${e.local ? ` · ${esc(e.local)}` : ""}</p>
        ${e.resumo ? `<p>${esc(e.resumo)}</p>` : ""}
        ${e.link_inscricao ? `<a class="link-seta" href="${esc(e.link_inscricao)}">Inscrição ↗</a>` : ""}
        ${e.docs ? `<a class="link-seta" href="${esc(e.docs)}">Mais informações ↗</a>` : ""}
      </div>
    </article>`;
  },

  pessoa: (p, papel, colorirArea = false) => `
    <article class="card-pessoa">
      <div class="retrato">${p.foto ? `<img src="${esc(urlFoto(p.foto))}" alt="Foto de ${esc(p.nome)}" loading="lazy">` : AVATAR}</div>
      <h3>${esc(p.nome)}</h3>
      ${papel ? `<span class="papel">${esc(papel)}</span>` : ""}
      ${p.area ? `<p${colorirArea ? ` class="area-cor area-${corDaArea(p.area)}"` : ""}>${esc(p.area)}</p>` : ""}
      <ul class="card-pessoa-contato">
        ${p.email ? `<li><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>` : ""}
        ${p.sala ? `<li>Sala ${esc(p.sala)}</li>` : ""}
        ${p.lattes ? `<li><a href="${esc(p.lattes)}">Currículo Lattes ↗</a></li>` : ""}
      </ul>
    </article>`,

  documentos: (d) => `
    <li class="item-documento">
      <a href="${esc(d.link)}">${esc(d.titulo)}</a>
      <span class="item-documento-info">${esc(d.tipo)}${d.acesso === "Requer conta UFOP" ? ' · <span class="etiqueta etiqueta-restrito">Requer conta UFOP</span>' : ""}</span>
      ${d.descricao ? `<p>${esc(d.descricao)}</p>` : ""}
    </li>`,

  catalogo: (c) => `
    <article class="card-catalogo">
      <h3>${c.link ? `<a href="${esc(c.link)}">${esc(c.titulo)}</a>` : esc(c.titulo)}</h3>
      ${c.descricao ? `<p>${esc(c.descricao)}</p>` : ""}
      <p class="card-meta">${[c.responsavel, c.ano, c.prazo ? `Prazo: ${dataCurta(c.prazo)}` : ""].filter(Boolean).map(esc).join(" · ")}</p>
    </article>`
};

/* ---------- Tipos de lista ---------- */

const tipos = {
  noticias: async ({ filtros, limite }) => {
    const linhas = filtrar(await carregarAba("noticias"), filtros)
      .sort((a, b) => sim(b.destaque) - sim(a.destaque) || porData("data")(a, b));
    return { html: linhas.slice(0, limite).map(card.noticias).join(""), total: linhas.length, classe: "grade-noticias" };
  },

  eventos: async ({ filtros, limite }) => {
    const hoje = hojeIso();
    const todas = filtrar(await carregarAba("eventos"), filtros);
    const proximos = todas.filter((e) => (e.data_fim || e.data_inicio) >= hoje).sort((a, b) => a.data_inicio.localeCompare(b.data_inicio));
    const passados = todas.filter((e) => (e.data_fim || e.data_inicio) < hoje).sort(porData("data_inicio"));
    const linhas = [...proximos, ...passados];
    return { html: linhas.slice(0, limite).map(card.eventos).join(""), total: linhas.length, classe: "lista-eventos" };
  },

  pessoas: async ({ filtros }) => {
    const linhas = filtrar(await carregarAba("pessoas"), filtros).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    return { html: linhas.map((p) => card.pessoa(p, p.cargo)).join(""), total: linhas.length, classe: "grade-pessoas" };
  },

  /* Integrantes de um órgão: aba funcoes (vigentes) + aba pessoas. */
  integrantes: async ({ filtros }) => {
    const [funcoes, pessoas] = await Promise.all([carregarAba("funcoes"), carregarAba("pessoas")]);
    const hoje = hojeIso();
    const vigentes = filtrar(funcoes, filtros).filter((f) => (!f.inicio || f.inicio <= hoje) && (!f.fim || f.fim >= hoje));
    const html = vigentes.map((f) => {
      const p = pessoas.find((x) => x.id === f.pessoa);
      return p ? card.pessoa(p, f.funcao) : "";
    }).join("");
    return { html, total: vigentes.length, classe: "grade-pessoas" };
  },

  documentos: async ({ filtros }) => {
    const linhas = filtrar(await carregarAba("documentos"), filtros).sort((a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"));
    return { html: linhas.map(card.documentos).join(""), total: linhas.length, classe: "lista-documentos", tag: "ul" };
  },

  catalogo: async ({ filtros }) => {
    const linhas = filtrar(await carregarAba("catalogo"), filtros).sort((a, b) => (b.ano || "").localeCompare(a.ano || ""));
    return { html: linhas.map(card.catalogo).join(""), total: linhas.length, classe: "grade-catalogo" };
  }
};

async function montar(el) {
  const { lista, vazio = "Nada publicado por enquanto." } = el.dataset;
  const filtros = JSON.parse(el.dataset.filtros || "{}");
  const limite = el.dataset.limite ? Number(el.dataset.limite) : undefined;
  try {
    if (el.dataset.organizarDocentes === "true") {
      const pessoas = filtrar(await carregarAba("pessoas"), filtros);
      montarDocentes(el, pessoas, card.pessoa);
      el.removeAttribute("aria-busy");
      return;
    }
    const { html, total, classe, tag = "div" } = await tipos[lista]({ filtros, limite });
    el.innerHTML = total ? `<${tag} class="${classe}">${html}</${tag}>` : `<p class="lista-vazia">${esc(vazio)}</p>`;
  } catch (erro) {
    console.error(erro);
    el.innerHTML = '<p class="lista-vazia lista-erro">Não foi possível carregar estas informações agora. Tente recarregar a página.</p>';
  }
  el.removeAttribute("aria-busy");
}

document.querySelectorAll("[data-lista]").forEach(montar);
