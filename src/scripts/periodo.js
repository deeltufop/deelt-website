/*
 * Período de IC e de extensão a partir das datas de início e fim (AAAA-MM-DD, campos de data; nunca texto livre).
 * A situação é calculada na data do build: o site é gerado de novo a cada deploy.
 */
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const DATA = /^\d{4}-\d{2}-\d{2}$/;

function validar(item) {
  if (!DATA.test(item.inicio ?? "") || !DATA.test(item.fim ?? "")) throw new Error(`Datas de início e fim inválidas em "${item.titulo}": ${item.inicio} / ${item.fim}`);
  if (item.fim < item.inicio) throw new Error(`Fim antes do início em "${item.titulo}"`);
}

const hojeIso = () => new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });

/** "Em andamento", "A iniciar" ou "Encerrado". */
export function situacao(item, hoje = hojeIso()) {
  validar(item);
  if (item.fim < hoje) return "Encerrado";
  if (item.inicio > hoje) return "A iniciar";
  return "Em andamento";
}

const mesAno = (iso) => `${MESES[Number(iso.slice(5, 7)) - 1]}/${iso.slice(0, 4)}`;

/** Ex.: "mar/2026 a fev/2027". */
export function periodoTexto(item) {
  validar(item);
  return `${mesAno(item.inicio)} a ${mesAno(item.fim)}`;
}

/** Ano em que terminou (agrupa os encerrados). */
export const anoFim = (item) => Number(item.fim.slice(0, 4));

/** Separa em atuais (em andamento e a iniciar) e encerrados, os mais recentes primeiro. */
export function separarPorSituacao(itens, hoje = hojeIso()) {
  const comSituacao = itens.map((item) => ({ ...item, situacao: situacao(item, hoje), periodo: periodoTexto(item) }));
  return {
    atuais: comSituacao.filter((i) => i.situacao !== "Encerrado").sort((a, b) => a.inicio.localeCompare(b.inicio)),
    encerrados: comSituacao.filter((i) => i.situacao === "Encerrado").sort((a, b) => b.fim.localeCompare(a.fim))
  };
}
