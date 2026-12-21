/*
 * Resolve imagens citadas pelo NOME do arquivo em src/assets/images/
 * (ou por URL completa). Só para uso em arquivos .astro (usa import.meta.glob do Vite).
 */
const imagens = import.meta.glob("../assets/images/*.{jpg,jpeg,png,webp,svg,gif}", { eager: true, import: "default" });

export function imagem(nome) {
  if (!nome) return "";
  if (/^(https?:)?\/\//.test(nome)) return nome;
  const encontrada = imagens[`../assets/images/${nome}`];
  if (!encontrada) throw new Error(`Imagem não encontrada em src/assets/images/: "${nome}"`);
  return encontrada.src;
}
