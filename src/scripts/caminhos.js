/* Monta endereços internos respeitando o "base" do astro.config.mjs. */
export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const href = (caminho = "") => `${base}${caminho}`;
