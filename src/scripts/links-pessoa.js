import { esc } from "./formatos.js";

const links = [
  { campo: "lattes", nome: "Currículo Lattes", icone: '<text x="12" y="17" text-anchor="middle" font-size="15" font-weight="700">L</text>' },
  { campo: "linkedin", nome: "LinkedIn", icone: '<text x="12" y="17" text-anchor="middle" font-size="14" font-weight="700">in</text>' },
  { campo: "github", nome: "GitHub", icone: '<path d="M8 20v-3c-3 0-5-2-5-5 0-1.6.6-3 1.7-4L4.5 4l3.8 1.5a11 11 0 0 1 7.4 0L19.5 4l-.2 4A5.2 5.2 0 0 1 21 12c0 3-2 5-5 5v3M8 18c-2 .5-3-.5-4-2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' },
  { campo: "site", nome: "Site", icone: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 12h16M12 4c-4 4-4 12 0 16M12 4c4 4 4 12 0 16" fill="none" stroke="currentColor" stroke-width="1.5"/>' }
];

export function linksPessoa(pessoa) {
  const itens = links.flatMap(({ campo, nome, icone }) => {
    const valor = pessoa[campo];
    if (!valor) return [];
    let url;
    try {
      url = new URL(valor);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error("Protocolo não permitido");
    } catch (erro) {
      console.warn(`[pessoas] Link inválido em "${campo}" para "${pessoa.nome}".`, erro);
      return [];
    }
    return [`<li><a href="${esc(url.href)}" aria-label="${nome}" title="${nome}"><svg viewBox="0 0 24 24" aria-hidden="true">${icone}</svg></a></li>`];
  });
  return itens.length ? `<ul class="card-pessoa-links" aria-label="Links de ${esc(pessoa.nome)}">${itens.join("")}</ul>` : "";
}
