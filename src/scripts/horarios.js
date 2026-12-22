/*
 * Grade semanal dos laboratórios (aba "Horários e monitoria").
 * Faixas de aula do ICEA: aulas de 50 min e intervalos (fonte: horário do DEELT, 2026.2).
 * As abas "turmas" e "monitorias" da planilha informam hora_inicio e hora_fim,
 * escolhidas em listas com os horários das faixas; a aula ocupa as faixas entre elas.
 */
export const faixas = [
  { inicio: "09:30", fim: "10:20" }, { inicio: "10:20", fim: "11:10" }, { inicio: "11:10", fim: "12:00" },
  { inicio: "12:00", fim: "13:30", intervalo: "Almoço" },
  { inicio: "13:30", fim: "14:20" }, { inicio: "14:20", fim: "15:10" },
  { inicio: "15:10", fim: "15:25", intervalo: "Intervalo" },
  { inicio: "15:25", fim: "16:15" }, { inicio: "16:15", fim: "17:05" },
  { inicio: "17:05", fim: "17:10", intervalo: "Intervalo" },
  { inicio: "17:10", fim: "18:00" }, { inicio: "18:00", fim: "18:50" }, { inicio: "18:50", fim: "19:40" }, { inicio: "19:40", fim: "20:30" },
  { inicio: "20:30", fim: "20:45", intervalo: "Intervalo" },
  { inicio: "20:45", fim: "21:35" }, { inicio: "21:35", fim: "22:25" }
];

export const diasGrade = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];

/* Opções das colunas hora_inicio e hora_fim da planilha (só horários das faixas de aula). */
export const horasInicio = faixas.filter((f) => !f.intervalo).map((f) => f.inicio);
export const horasFim = faixas.filter((f) => !f.intervalo).map((f) => f.fim);

/** "17:10", "17:10:00", "17h10", "9:30" → "17:10" / "09:30" ("" se não for hora). O Google costuma mandar "17:10:00". */
export function normalizarHora(valor) {
  const m = String(valor ?? "").trim().match(/^(\d{1,2})\s*[:h]\s*(\d{2})/i);
  return m ? `${m[1].padStart(2, "0")}:${m[2]}` : "";
}

/** Índices das faixas de aula entre hora_inicio e hora_fim (inclusive). */
export function faixasOcupadas(inicio, fim) {
  if (!inicio || !fim) return [];
  return faixas.flatMap((f, i) => (!f.intervalo && f.inicio >= inicio && f.fim <= fim ? [i] : []));
}

/** Grade: grade[faixa][dia] = lista de entradas { dia, hora_inicio, hora_fim, ... }. */
export function montarGrade(entradas) {
  const grade = faixas.map(() => diasGrade.map(() => []));
  for (const e of entradas) {
    const d = diasGrade.indexOf(e.dia);
    if (d < 0) continue;
    for (const i of faixasOcupadas(e.hora_inicio, e.hora_fim)) grade[i][d].push(e);
  }
  return grade;
}

/* Uma cor fixa por disciplina, escolhida pelo código (ELT341 tem sempre a mesma cor). */
const PALETA = ["#2b4f7e", "#87303b", "#2f7d5b", "#b7791f", "#7a4fa0", "#1f7a8c", "#b5523b", "#5b6b2f", "#a23e7d", "#3d5a99"];
export const codigoDisciplina = (disciplina) => String(disciplina ?? "").split(" - ")[0].trim();
export function corDisciplina(disciplina) {
  const codigo = codigoDisciplina(disciplina).toUpperCase();
  let h = 0;
  for (const c of codigo) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PALETA[h % PALETA.length];
}
