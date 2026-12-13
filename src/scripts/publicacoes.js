import { validarPublicacao } from "./publicacoes-metadados.js";
import { prepararMarkdown } from "./markdown-publicacoes.js";
import { parseFrontmatter } from "astro/markdown";
import { markdownToHtml } from "satteri";

const arquivos = {
  noticias: import.meta.glob("../conteudo/noticias/**/*.md", { query: "?raw", import: "default", eager: true }),
  eventos: import.meta.glob("../conteudo/eventos/**/*.md", { query: "?raw", import: "default", eager: true })
};

export async function publicacoes(tipo) {
  const ids = new Set();
  const resultado = [];
  for (const [arquivo, texto] of Object.entries(arquivos[tipo])) {
    let dados;
    try {
      const { frontmatter, content } = parseFrontmatter(prepararMarkdown(texto));
      dados = validarPublicacao(tipo, arquivo, frontmatter, ids);
      if (!dados) continue;
      const { html } = await markdownToHtml(content, { features: { gfm: true, smartPunctuation: true } });
      resultado.push({ ...dados, html });
    } catch (erro) {
      if (dados) ids.delete(dados.id);
      console.warn(`[publicações] ${arquivo}: ${erro.message} Arquivo ignorado.`);
    }
  }
  return resultado;
}
