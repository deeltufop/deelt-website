/*
 * Calendário acadêmico da graduação presencial da UFOP — 2027.
 * Fonte: Prograd, Resolução Congrad 309/2026, versão atualizada em 26/11/2026
 * (https://prograd.ufop.br/sites/default/files/calendario_academico_presencial_2027_v5_1.pdf).
 * Para atualizar: troque a lista de eventos e o link do PDF. Datas no formato AAAA-MM-DD; "fim" só em intervalos.
 */
export const calendarioFonte = {
  rotulo: "Calendário oficial 2027 (PDF da Prograd)",
  href: "https://prograd.ufop.br/sites/default/files/calendario_academico_presencial_2027_v5_1.pdf",
  pagina: "https://prograd.ufop.br/calendario-academico",
  versao: "Resolução Congrad 309/2026, atualizada em 26/11/2026"
};

export const tiposEvento = [
  { id: "letivo", rotulo: "Período letivo", cor: "#87303b" },
  { id: "matricula", rotulo: "Matrícula e ajustes", cor: "#2b4f7e" },
  { id: "prazo", rotulo: "Prazos", cor: "#c98a2e" },
  { id: "exame", rotulo: "Exames especiais", cor: "#7a4fa0" },
  { id: "feriado", rotulo: "Feriados", cor: "#2f7d5b" },
  { id: "recesso", rotulo: "Recessos", cor: "#7d7d7d" }
];

/* Semestres: os dias dentro deles ganham um fundo claro no calendário. */
export const semestres = [
  { rotulo: "2027/1", inicio: "2027-02-22", fim: "2027-06-26" },
  { rotulo: "2027/2", inicio: "2027-08-02", fim: "2027-12-11" }
];

export const eventos = [
  { data: "2027-01-01", titulo: "Confraternização Universal", tipo: "feriado" },
  { data: "2027-02-09", titulo: "Carnaval", tipo: "feriado" },
  { data: "2027-02-12", fim: "2027-02-14", titulo: "1º ajuste de matrícula (2027/1)", tipo: "matricula" },
  { data: "2027-02-18", titulo: "2º ajuste de matrícula (2027/1)", tipo: "matricula" },
  { data: "2027-02-20", titulo: "Término do recesso acadêmico", tipo: "recesso" },
  { data: "2027-02-22", titulo: "Início do período letivo e das aulas de 2027/1", tipo: "letivo" },
  { data: "2027-02-26", titulo: "3º ajuste de matrícula (2027/1)", tipo: "matricula" },
  { data: "2027-03-01", titulo: "4º e último ajuste de matrícula (2027/1)", tipo: "matricula" },
  { data: "2027-03-22", titulo: "Último dia para trancamento (2027/1)", tipo: "prazo" },
  { data: "2027-03-26", titulo: "Sexta-feira Santa", tipo: "feriado" },
  { data: "2027-03-27", titulo: "Recesso (Sábado de Aleluia)", tipo: "recesso" },
  { data: "2027-04-21", titulo: "Tiradentes", tipo: "feriado" },
  { data: "2027-04-29", titulo: "Aniversário de João Monlevade (sem aulas no campus)", tipo: "feriado" },
  { data: "2027-05-01", titulo: "Dia do Trabalhador", tipo: "feriado" },
  { data: "2027-05-27", titulo: "Corpus Christi", tipo: "feriado" },
  { data: "2027-05-28", fim: "2027-05-29", titulo: "Recesso acadêmico", tipo: "recesso" },
  { data: "2027-06-26", titulo: "Término do período letivo de 2027/1", tipo: "letivo" },
  { data: "2027-06-28", fim: "2027-07-03", titulo: "Exames especiais (2027/1)", tipo: "exame" },
  { data: "2027-07-05", titulo: "Último dia para lançamento de notas (2027/1)", tipo: "prazo" },
  { data: "2027-07-05", fim: "2027-07-31", titulo: "Recesso acadêmico", tipo: "recesso" },
  { data: "2027-07-07", titulo: "Último dia para alteração de notas (2027/1)", tipo: "prazo" },
  { data: "2027-07-23", fim: "2027-07-25", titulo: "1º ajuste de matrícula (2027/2)", tipo: "matricula" },
  { data: "2027-07-29", titulo: "2º ajuste de matrícula (2027/2)", tipo: "matricula" },
  { data: "2027-08-02", titulo: "Início das aulas e do período letivo de 2027/2", tipo: "letivo" },
  { data: "2027-08-05", titulo: "3º ajuste de matrícula (2027/2)", tipo: "matricula" },
  { data: "2027-08-06", titulo: "4º e último ajuste de matrícula (2027/2)", tipo: "matricula" },
  { data: "2027-08-30", titulo: "Último dia para trancamento (2027/2)", tipo: "prazo" },
  { data: "2027-09-06", titulo: "Recesso acadêmico", tipo: "recesso" },
  { data: "2027-09-07", titulo: "Independência do Brasil", tipo: "feriado" },
  { data: "2027-10-11", titulo: "Recesso acadêmico", tipo: "recesso" },
  { data: "2027-10-12", titulo: "Nossa Senhora Aparecida", tipo: "feriado" },
  { data: "2027-10-28", titulo: "Recesso (Dia do Servidor Público)", tipo: "recesso" },
  { data: "2027-10-29", fim: "2027-10-30", titulo: "Recesso acadêmico", tipo: "recesso" },
  { data: "2027-11-01", titulo: "Recesso acadêmico", tipo: "recesso" },
  { data: "2027-11-02", titulo: "Finados", tipo: "feriado" },
  { data: "2027-11-15", titulo: "Proclamação da República", tipo: "feriado" },
  { data: "2027-11-20", titulo: "Zumbi dos Palmares e Consciência Negra", tipo: "feriado" },
  { data: "2027-12-11", titulo: "Término do período letivo de 2027/2", tipo: "letivo" },
  { data: "2027-12-13", fim: "2027-12-18", titulo: "Exames especiais (2027/2)", tipo: "exame" },
  { data: "2027-12-20", titulo: "Último dia para lançamento de notas (2027/2)", tipo: "prazo" },
  { data: "2027-12-20", fim: "2027-12-31", titulo: "Recesso acadêmico", tipo: "recesso" },
  { data: "2027-12-21", titulo: "Último dia para alteração de notas (2027/2)", tipo: "prazo" }
];
