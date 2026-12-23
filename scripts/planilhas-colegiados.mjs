/*
 * Planilhas dos colegiados guardadas no repositório (planilha/base-<colegiado>.xlsx) → CSV do site.
 * Roda sozinho em todo "astro dev" e "astro build" (integração em astro.config.mjs), inclusive no
 * deploy: basta salvar o .xlsx, fazer commit e push. Os CSV gerados não vão para o Git.
 */
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { fontes } from "../src/config/fontes.js";
import { colunasAusentes } from "../src/scripts/csv.js";
import { escreverCsvs } from "./csv.mjs";
import { lerXlsx } from "./ler-xlsx.mjs";

const comArquivo = () => Object.values(fontes).filter((f) => f.arquivo && existsSync(f.arquivo));

export async function gerarCsvsColegiados(pasta = "public/dados") {
  for (const fonte of comArquivo()) {
    const { dados, cabecalhos } = await lerXlsx(fonte.arquivo, Object.keys(fonte.abas));
    for (const [nome, aba] of Object.entries(fonte.abas)) {
      if (!cabecalhos[nome]) throw new Error(`${fonte.arquivo}: falta a aba "${nome}".`);
      const faltando = colunasAusentes(aba, cabecalhos[nome]);
      if (faltando.length) throw new Error(`${fonte.arquivo}, aba "${nome}": faltam as colunas ${faltando.join(", ")}.`);
    }
    escreverCsvs(fonte.abas, dados, `${pasta}/${fonte.pasta}`);
  }
}

export const planilhasColegiados = () => ({
  name: "planilhas-colegiados",
  hooks: {
    "astro:config:setup": async ({ addWatchFile, logger }) => {
      await gerarCsvsColegiados();
      for (const f of comArquivo()) {
        addWatchFile(pathToFileURL(resolve(f.arquivo))); // no "npm run dev", salvar a planilha recarrega o site
        logger.info(`${f.arquivo} lida`);
      }
    }
  }
});
