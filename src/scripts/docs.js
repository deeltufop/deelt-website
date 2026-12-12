/*
 * EM CONSTRUÇÃO — corpo das notícias vindo do Google Docs.
 * Baixa o Docs como HTML pela API do Drive (precisa de googleApiKey em
 * src/config/planilha.js e do Docs compartilhado com "qualquer pessoa com o link")
 * e converte para HTML limpo, no estilo do site: mantém negrito, itálico,
 * sublinhado, títulos, listas, links, tabelas e imagens.
 * Ainda não testado com um Docs real — ver plan/plan.md.
 */
import { fontePlanilha } from "../config/planilha.js";

export const idDoDocs = (link) => (String(link).match(/\/document\/d\/([\w-]+)/) || [])[1] || "";

export async function baixarDocs(link) {
  const id = idDoDocs(link);
  if (!id || !fontePlanilha.googleApiKey) return null;
  const url = `https://www.googleapis.com/drive/v3/files/${id}/export?mimeType=text%2Fhtml&key=${fontePlanilha.googleApiKey}`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`Drive API: HTTP ${resp.status}`);
  return limparHtmlDoDocs(await resp.text());
}

const PERMITIDAS = new Set(["P", "H1", "H2", "H3", "H4", "UL", "OL", "LI", "A", "IMG", "TABLE", "TBODY", "TR", "TD", "TH", "BR", "HR", "STRONG", "EM", "U", "SPAN", "BLOCKQUOTE"]);

export function limparHtmlDoDocs(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");

  // Classes do Docs → negrito / itálico / sublinhado
  const estilos = {};
  const css = [...doc.querySelectorAll("style")].map((s) => s.textContent).join("\n");
  for (const [, classes, corpo] of css.matchAll(/((?:\.[\w-]+\s*,?\s*)+)\{([^}]*)\}/g)) {
    const efeito = {
      negrito: /font-weight:\s*(700|bold)/.test(corpo),
      italico: /font-style:\s*italic/.test(corpo),
      sublinhado: /text-decoration:[^;]*underline/.test(corpo)
    };
    for (const c of classes.match(/[\w-]+/g)) estilos[c] = efeito;
  }

  const limpar = (no) => {
    for (const filho of [...no.children]) {
      limpar(filho);
      if (filho.tagName === "SPAN") {
        let alvo = filho;
        for (const c of filho.classList) {
          const e = estilos[c] || {};
          if (e.sublinhado && !filho.closest("a")) alvo = embrulhar(alvo, "u");
          if (e.italico) alvo = embrulhar(alvo, "em");
          if (e.negrito) alvo = embrulhar(alvo, "strong");
        }
      }
      if (!PERMITIDAS.has(filho.tagName)) { filho.replaceWith(...filho.childNodes); continue; }
      if (filho.tagName === "A") {
        const real = new URL(filho.getAttribute("href") || "", "https://x").searchParams.get("q");
        if (real) filho.setAttribute("href", real);
      }
      for (const attr of [...filho.attributes]) {
        if (!["href", "src", "alt", "colspan", "rowspan"].includes(attr.name)) filho.removeAttribute(attr.name);
      }
      if (filho.tagName === "IMG") filho.setAttribute("loading", "lazy");
    }
  };
  const embrulhar = (el, tag) => { const w = el.ownerDocument.createElement(tag); el.replaceWith(w); w.append(el); return w; };

  limpar(doc.body);
  doc.body.querySelectorAll("span").forEach((s) => s.replaceWith(...s.childNodes));
  doc.body.querySelectorAll("p").forEach((p) => { if (!p.textContent.trim() && !p.querySelector("img")) p.remove(); });
  return doc.body.innerHTML;
}
