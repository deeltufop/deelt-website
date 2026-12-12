import { defineConfig } from "astro/config";

// Endereço de publicação. Ajuste quando o repositório/domínio do DEELT for definido (ver plan/plan.md, pendências).
export default defineConfig({
  site: "https://thainanst.github.io",
  base: "/deelt-website",
  trailingSlash: "always"
});
