/*
 * De qual planilha vem cada aba. "deelt" é a planilha do departamento; as outras são as dos
 * colegiados (campo "planilha" em colegiados.js), identificadas pelo slug.
 *   pasta     subpasta de public/dados/ (e da cópia do deploy) com os CSV desta fonte
 *   aoVivo    abas lidas do Google quando a página abre; as demais são copiadas a cada push
 *   arquivo   .xlsx do repositório, usado enquanto não há googleSheetId
 */
import { abas, abasAoVivo, fontePlanilha } from "./planilha.js";
import { colegiados } from "./colegiados.js";
import { abasDoColegiado } from "./planilha-colegiado.js";

export const fontes = {
  deelt: { googleSheetId: fontePlanilha.googleSheetId, abas, aoVivo: abasAoVivo, pasta: "" },
  ...Object.fromEntries(colegiados.filter((c) => c.planilha).map((c) => [c.slug, {
    googleSheetId: c.planilha.googleSheetId, arquivo: c.planilha.arquivo,
    abas: abasDoColegiado(c), aoVivo: ["reunioes"], pasta: `colegiados/${c.slug}/`
  }]))
};

export const urlGoogle = (id, aba) => `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(aba)}`;
