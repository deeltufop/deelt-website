/*
 * Tolerância a digitação na planilha.
 * - Listas (vínculo, órgão, laboratório, dia, sim/não…): o valor digitado vira a opção oficial,
 *   ignorando maiúsculas, acentos e espaços sobrando ("DOCENTE " → "Docente").
 * - Textos marcados com ajustarMaiusculas (nomes, cargos, disciplinas…): se vierem TODO em
 *   maiúsculas, viram "Primeira Letra Maiúscula", com de/da/do/e em minúscula.
 *   Códigos com número (ELT341, EE3, H304), siglas conhecidas e algarismos romanos ficam como estão.
 * E-mails e ids não passam por aqui: precisam ser digitados exatamente.
 */
export const chave = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim().toLowerCase();

/** Valor digitado → opção oficial da lista (ou o próprio valor, limpo, se não houver correspondência). */
export function opcaoOficial(valor, opcoes) {
  const limpo = String(valor ?? "").replace(/\s+/g, " ").trim();
  const k = chave(limpo);
  return opcoes.find((o) => chave(o) === k) ?? limpo;
}

const MINUSCULAS = new Set(["a", "as", "o", "os", "e", "de", "da", "das", "do", "dos", "em", "na", "nas", "no", "nos", "para", "por", "com"]);
const SIGLAS = new Set(["UFOP", "UFMG", "UFJF", "UFV", "UNIFEI", "ICEA", "ICT", "DEELT", "DECEA", "DECSI", "COEE", "NDE", "PRACE", "NACE", "PROGRAD", "PROPP", "PROEX", "CLP", "CLPS", "FPGA", "FPGAS", "TCC", "IC", "PPGEE", "MEC", "LTDA"]);
const ROMANOS = /^(I|II|III|IV|V|VI|VII|VIII|IX|X)$/;

/** Ajusta texto digitado todo em maiúsculas. Textos com letras minúsculas não mudam. */
export function ajustarMaiusculas(valor) {
  const texto = String(valor ?? "").replace(/\s+/g, " ").trim();
  if (!/[A-ZÀ-Ý]/.test(texto) || /[a-zà-ÿ]/.test(texto)) return texto;
  let primeira = true;
  return texto.replace(/[A-Za-zÀ-ÿ0-9]+/g, (palavra) => {
    const era = primeira; primeira = false;
    if (/\d/.test(palavra) || SIGLAS.has(palavra) || ROMANOS.test(palavra)) return palavra;
    const min = palavra.toLowerCase();
    if (!era && MINUSCULAS.has(min)) return min;
    return min.charAt(0).toUpperCase() + min.slice(1);
  });
}
