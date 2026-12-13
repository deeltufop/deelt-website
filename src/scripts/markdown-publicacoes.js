import { markdownToMdast } from "satteri";

function celulas(linha) {
  const texto = linha.trim().replace(/^\|/, "").replace(/\|$/, "");
  return texto.split(/(?<!\\)\|/).map((parte) => parte.trim().replace(/\\\|/g, "|"));
}

export function prepararMarkdown(texto) {
  const linhas = texto.replace(/^\uFEFF/, "").split(/\r?\n/);
  const inicio = linhas.findIndex((linha) => linha.trim());
  if (inicio < 0 || !linhas[inicio].trim().startsWith("|")) return texto;
  const primeiro = celulas(linhas[inicio]);
  const separador = celulas(linhas[inicio + 1] ?? "");
  if (primeiro.length !== 2 || separador.length !== 2 || !separador.every((s) => /^:?-{3,}:?$/.test(s))) return texto;

  const linhasTabela = [primeiro];
  let fim = inicio + 2;
  while (fim < linhas.length && linhas[fim].trim().startsWith("|")) {
    const linha = celulas(linhas[fim]);
    if (linha.length !== 2) throw new Error("A tabela de metadados deve ter duas colunas.");
    linhasTabela.push(linha);
    fim++;
  }
  const textoSimples = (no) => no.children
    ? no.children.map(textoSimples).join("")
    : no.alt ?? no.value ?? "";
  const limpar = (s) => textoSimples(markdownToMdast(s)).trim();
  const cabecalho = linhasTabela.map(([chave, valor]) => [limpar(chave), limpar(valor)]);
  if (/^(campo|metadado)$/i.test(cabecalho[0][0]) && /^(valor|conteúdo|conteudo)$/i.test(cabecalho[0][1])) cabecalho.shift();
  if (!cabecalho.some(([chave]) => /^publicar$/i.test(chave))) return texto;
  const vistos = new Set();
  const yaml = cabecalho.map(([chave, valor]) => {
    const normalizada = chave.toLowerCase().trim();
    if (!normalizada || vistos.has(normalizada)) throw new Error(`Campo de metadados duplicado ou vazio: ${chave}.`);
    vistos.add(normalizada);
    return `${JSON.stringify(chave)}: ${JSON.stringify(valor)}`;
  });
  return `---\n${yaml.join("\n")}\n---\n${linhas.slice(fim).join("\n")}`;
}
