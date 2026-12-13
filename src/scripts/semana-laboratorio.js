export const diasSemana = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira"];
export const primeiraHora = 8;
export const ultimaHora = 18;

/** Organiza a semana por hora e recusa horários inválidos ou sobrepostos. */
export function montarSemana(atividades) {
  const grade = Array.from({ length: ultimaHora - primeiraHora }, () => Array(diasSemana.length).fill(null));
  for (const atividade of atividades) {
    const { dia, inicio, fim } = atividade;
    if (!Number.isInteger(dia) || dia < 0 || dia >= diasSemana.length ||
        !Number.isInteger(inicio) || !Number.isInteger(fim) ||
        inicio < primeiraHora || fim > ultimaHora || inicio >= fim) {
      throw new Error(`Horário inválido no calendário do laboratório: ${atividade.titulo}`);
    }
    for (let hora = inicio; hora < fim; hora++) {
      if (grade[hora - primeiraHora][dia] !== null) {
        throw new Error(`Horários sobrepostos no calendário do laboratório: ${atividade.titulo}`);
      }
      grade[hora - primeiraHora][dia] = hora === inicio ? atividade : false;
    }
  }
  return grade;
}
