/* Exporta um Google Docs público e adapta seu HTML ao estilo do site. */
export function idDoDocs(link) {
  try {
    const url = new URL(link);
    if (url.protocol !== "https:" || url.hostname !== "docs.google.com") return "";
    return url.pathname.match(/^\/document\/d\/([\w-]+)(?:\/|$)/)?.[1] || "";
  } catch {
    return "";
  }
}

export async function baixarDocs(link) {
  const id = idDoDocs(link);
  if (!id) throw new Error("Link do Google Docs inválido.");
  const url = `https://docs.google.com/document/d/${id}/export?format=html`;
  const resp = await fetch(url, { credentials: "omit" });
  if (!resp.ok) throw new Error(`Google Docs: HTTP ${resp.status}`);
  const corpo = limparHtmlDoDocs(await resp.text());
  if (!corpo.trim()) throw new Error("O documento não contém texto ou imagens.");
  return corpo;
}

const PERMITIDAS = new Set(["P", "H1", "H2", "H3", "H4", "UL", "OL", "LI", "A", "IMG", "TABLE", "TBODY", "TR", "TD", "TH", "BR", "HR", "STRONG", "EM", "U", "SPAN", "BLOCKQUOTE"]);
const DESCARTADAS = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "SVG", "MATH", "FORM", "TEMPLATE"]);

function urlSegura(valor, imagem = false) {
  if (imagem && /^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(valor)) return valor;
  try {
    const url = new URL(valor);
    const protocolos = imagem ? ["https:", "http:"] : ["https:", "http:", "mailto:", "tel:"];
    return protocolos.includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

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
      if (DESCARTADAS.has(filho.tagName)) { filho.remove(); continue; }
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
        const href = filho.getAttribute("href") || "";
        let destino = href;
        try {
          const url = new URL(href);
          if (url.hostname === "www.google.com" && url.pathname === "/url") destino = url.searchParams.get("q") || href;
        } catch { /* Link inválido será removido abaixo. */ }
        const seguro = urlSegura(destino);
        if (seguro) filho.setAttribute("href", seguro);
        else filho.removeAttribute("href");
      }
      if (filho.tagName === "IMG") {
        const seguro = urlSegura(filho.getAttribute("src") || "", true);
        if (!seguro) { filho.remove(); continue; }
        filho.setAttribute("src", seguro);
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
