/* Utilitários compartilhados pelo servidor (Astro) e pelo navegador. */

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function urlFoto(url) {
  const arquivo = url.match(/^https?:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)(?:[/?#]|$)/i);
  if (!arquivo) return url;
  const recurso = new URL(url).searchParams.get("resourcekey");
  const parametros = new URLSearchParams({ id: arquivo[1], sz: "w400" });
  if (recurso) parametros.set("resourcekey", recurso);
  return `https://drive.google.com/thumbnail?${parametros}`;
}

export const slug = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** "2026-12-10" → "10 dez 2026" */
export function dataCurta(iso) {
  if (!iso) return "";
  const [a, m, d] = iso.split("-");
  return `${d} ${meses[Number(m) - 1]} ${a}`;
}

/** "2026-12-10" → { dia: "10", mes: "dez", ano: "2026" } */
export function partesData(iso) {
  const [ano, m, dia] = (iso || "").split("-");
  return { dia, mes: meses[Number(m) - 1] ?? "", ano };
}

/** "2026-12-10" → "quinta-feira, 10 de dezembro de 2026" */
export function dataLonga(iso) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${iso}T12:00:00Z`));
}

export const hojeIso = () => new Date().toISOString().slice(0, 10);

/** Identificador estável da notícia/evento (usado no endereço da página). */
export const idPublicacao = (linha) => `${linha.data || linha.data_inicio}-${slug(linha.titulo)}`;
