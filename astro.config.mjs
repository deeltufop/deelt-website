import { defineConfig } from "astro/config";
import { planilhasColegiados } from "./scripts/planilhas-colegiados.mjs";

export default defineConfig({
  site: "https://deeltufop.github.io",
  base: "/deelt-website",
  trailingSlash: "always",
  integrations: [planilhasColegiados()]
});
