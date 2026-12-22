/*
 * Departamento › História — conteúdo ESTÁTICO.
 * Fontes: deelt.ufop.br/historia, PPC 2023 de Engenharia Elétrica, ppgee.ufop.br/apresentacao
 * e notícias sobre os novos cursos da UFOP (Sisu 2027).
 * Marcos do CURSO de Engenharia Elétrica não são repetidos aqui: vêm de src/config/cursos.js.
 */
import { cursos } from "../config/cursos.js";

export const historiaTexto = [
  "A história do Departamento de Engenharia Elétrica (DEELT) começa com a chegada da UFOP a João Monlevade, em 2002, quando foram criados o Departamento de Ciências Exatas e Aplicadas (DECEA) e o curso de Engenharia de Produção. Com a adesão da universidade ao Reuni, em 2007, nasceram os cursos de Engenharia de Computação e Engenharia Elétrica, no Instituto de Ciências Exatas e Aplicadas (ICEA).",
  "A primeira turma de Engenharia Elétrica começou no segundo semestre de 2009, ainda dentro do DECEA. Com o crescimento do curso, do corpo docente e dos laboratórios, o DEELT foi criado em 2013, reunindo os professores da área.",
  "Desde então, o departamento formou suas primeiras turmas, teve o curso reconhecido pelo MEC, passou a oferecer um mestrado acadêmico em parceria com a UNIFEI e prepara a chegada de quatro cursos superiores de tecnologia."
];

/* categoria: "ufop" | "departamento" | "curso" | "pos" | "novos" (cor do marco) */
const marcosInstitucionais = [
  { ano: "1969", categoria: "ufop", titulo: "Criação da UFOP", texto: "Em 21 de agosto de 1969, a união da Escola de Farmácia (1839) e da Escola de Minas (1876) dá origem à Universidade Federal de Ouro Preto." },
  { ano: "2002", categoria: "ufop", titulo: "A UFOP chega a João Monlevade", texto: "Criação do Departamento de Ciências Exatas e Aplicadas (DECEA) e do curso de Engenharia de Produção." },
  { ano: "2007", categoria: "ufop", titulo: "Reuni e novos cursos", texto: "Com a adesão da UFOP ao Reuni, são criados os cursos de Engenharia de Computação e Engenharia Elétrica, no ICEA." },
  { ano: "2013", categoria: "departamento", titulo: "Nasce o DEELT", texto: "Criação do Departamento de Engenharia Elétrica, que passa a reunir os professores e os laboratórios da área." },
  { ano: "2024", categoria: "pos", titulo: "Mestrado em Engenharia Elétrica", texto: "Início das atividades do PPGEE, mestrado acadêmico em parceria entre a UFOP (ICEA) e a UNIFEI (Itabira)." },
  { ano: "2027", categoria: "novos", titulo: "Quatro cursos de tecnologia", texto: "Início previsto dos cursos superiores de tecnologia em Eletrônica Industrial e Automação Industrial (1º semestre) e em Eletrotécnica Industrial e Energias Renováveis (2º semestre)." }
];

const ee = cursos.find((c) => c.slug === "engenharia-eletrica");
const marcosCurso = (ee?.marcos ?? []).map((m) => ({ ...m, categoria: "curso" }));

/** Todos os marcos, em ordem cronológica (marcos do mesmo ano ficam juntos). */
export const marcosHistoria = [...marcosInstitucionais, ...marcosCurso]
  .sort((a, b) => a.ano.localeCompare(b.ano));

export const categoriasHistoria = {
  ufop: "UFOP e ICEA",
  departamento: "Departamento",
  curso: "Engenharia Elétrica",
  pos: "Pós-graduação",
  novos: "Novos cursos"
};
