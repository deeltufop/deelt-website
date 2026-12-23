/*
 * Listas alimentadas pela planilha. Um único lugar define como cada tipo de
 * registro aparece (card de notícia, de pessoa, de documento...).
 * O componente <ListaPlanilha> cria o contêiner; este script preenche.
 */
import { carregarAba, sim } from "./planilha.js";
import { esc, dataCurta, hojeIso, urlFoto } from "./formatos.js";
import { corDaArea, montarDocentes } from "./docentes.js";
import { linksPessoa } from "./links-pessoa.js";
import { carregarPublicacoes, cardNoticia, cardEvento } from "./cards-publicacoes.js";
import { filtrarPublicacoes } from "./busca-publicacoes.js";

import { AVATAR } from "./avatar.js";
import { chave } from "./texto-planilha.js";
import { agruparAtendimento, ordenarDocumentos, ordenarIntegrantes, papelIntegrante, vigente } from "./colegiado.js";
import { faixas, diasGrade, montarGrade, corDisciplina, codigoDisciplina } from "./horarios.js";

const filtrar = (linhas, filtros = {}) =>
  // Comparação tolerante (maiúsculas, acentos, espaços): filtros usam órgão, laboratório, origem, categoria…, nunca e-mail.
  linhas.filter((l) => Object.entries(filtros).every(([k, v]) => [v].flat().some((x) => chave(x) === chave(l[k]))));

const porData = (campo) => (a, b) => (b[campo] || "").localeCompare(a[campo] || "");

/* ---------- Modelos de card ---------- */

const card = {
  noticias: cardNoticia,
  eventos: cardEvento,

  pessoa: (p, papel, colorirArea = false) => `
    <article class="card-pessoa">
      <div class="retrato">${p.foto ? `<img src="${esc(urlFoto(p.foto))}" alt="Foto de ${esc(p.nome)}" loading="lazy">` : AVATAR}</div>
      <h3>${esc(p.nome)}</h3>
      ${papel ? `<span class="papel">${esc(papel)}</span>` : ""}
      ${p.area ? `<p class="${colorirArea ? `area-cor area-${corDaArea(p.area)}` : "area-neutra"}">${esc(p.area)}</p>` : ""}
      <ul class="card-pessoa-contato">
        ${p.email ? `<li><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>` : ""}
        ${p.sala ? `<li>Sala ${esc(p.sala)}</li>` : ""}
      </ul>
      ${linksPessoa(p)}
    </article>`,

  documentos: (d) => `
    <li class="item-documento">
      <a href="${esc(d.link)}">${esc(d.titulo)}</a>
      <span class="item-documento-info">${esc(d.tipo)}${d.acesso === "Requer conta UFOP" ? ' · <span class="etiqueta etiqueta-restrito">Requer conta UFOP</span>' : ""}</span>
      ${d.descricao ? `<p>${esc(d.descricao)}</p>` : ""}
    </li>`,

  atendimento: (s) => `
    <section class="card-topico">
      <h2>${esc(s.setor)}</h2>
      ${s.responsavel ? `<p>${esc(s.responsavel)}</p>` : ""}
      <ul class="atendimento-dados">
        ${s.email ? `<li><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></li>` : ""}
        ${s.telefone ? `<li>Telefone: ${esc(s.telefone)}</li>` : ""}
        ${s.whatsapp ? `<li>WhatsApp: ${esc(s.whatsapp)}</li>` : ""}
        ${s.sala ? `<li>Sala ${esc(s.sala)}</li>` : ""}
        ${s.horarios.map((h) => `<li>${esc(h)}</li>`).join("")}
      </ul>
    </section>`
};

/* ---------- Tipos de lista ---------- */

const REPRESENTA_DEPARTAMENTO = /^[A-Z]+$/; // siglas (DEELT, DECEA…); discente e técnico já aparecem no papel

const tipos = {
  noticias: async ({ filtros, limite }) => {
    const linhas = filtrarPublicacoes("noticias", filtrar(await carregarPublicacoes("noticias"), filtros))
      .sort((a, b) => sim(b.destaque) - sim(a.destaque) || porData("data")(a, b));
    return { html: linhas.slice(0, limite).map(card.noticias).join(""), total: linhas.length, classe: "grade-noticias" };
  },

  eventos: async ({ filtros, limite }) => {
    const linhas = filtrarPublicacoes("eventos", filtrar(await carregarPublicacoes("eventos"), filtros))
      .sort((a, b) => a.data_inicio.localeCompare(b.data_inicio));
    const html = limite
      ? linhas.slice(0, limite).map(card.eventos).join("")
      : linhas.map(card.eventos).join("");
    return { html, total: linhas.length, classe: "lista-eventos" };
  },

  pessoas: async ({ filtros }) => {
    const linhas = filtrar(await carregarAba("pessoas"), filtros).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    return { html: linhas.map((p) => card.pessoa(p, p.cargo)).join(""), total: linhas.length, classe: "grade-pessoas" };
  },

  /* Integrantes de um órgão do colegiado (planilha do colegiado). Quem também está na aba pessoas do
     departamento, com o mesmo e-mail, ganha foto, sala e links; sem isso, o card sai só com o nome. */
  membros: async ({ filtros, fonte }) => {
    const [membros, pessoas] = await Promise.all([carregarAba("integrantes", fonte), carregarAba("pessoas").catch(() => [])]);
    const linhas = ordenarIntegrantes(filtrar(membros, filtros).filter((m) => vigente(m, hojeIso())));
    const html = linhas.map((m) => {
      const p = m.email && pessoas.find((x) => chave(x.email) === chave(m.email));
      return card.pessoa({ ...p, nome: m.nome, email: m.email, area: REPRESENTA_DEPARTAMENTO.test(m.representacao) ? m.representacao : "" }, papelIntegrante(m));
    }).join("");
    return { html, total: linhas.length, classe: "grade-pessoas" };
  },

  /* Contatos e horários do colegiado. O nome de quem coordena o curso vem da aba integrantes. */
  atendimento: async ({ fonte }) => {
    const [linhas, membros] = await Promise.all([carregarAba("atendimento", fonte), carregarAba("integrantes", fonte).catch(() => [])]);
    const quem = (funcao) => membros.find((m) => m.funcao === funcao && vigente(m, hojeIso()))?.nome;
    const setores = agruparAtendimento(linhas).map((s) => {
      if (s.setor !== "Coordenação do curso" || s.responsavel) return s;
      const nomes = [["Coordenador(a)", "coordenação"], ["Vice-coordenador(a)", "vice"]].map(([f, r]) => quem(f) && `${quem(f)} (${r})`).filter(Boolean);
      return { ...s, responsavel: nomes.join(" e ") };
    });
    return { html: setores.map(card.atendimento).join(""), total: setores.length, classe: "grade-atendimento" };
  },

  /* Integrantes de um órgão: aba funcoes (vigentes) + aba pessoas. */
  integrantes: async ({ filtros }) => {
    const [funcoes, pessoas] = await Promise.all([carregarAba("funcoes"), carregarAba("pessoas")]);
    const hoje = hojeIso();
    const vigentes = filtrar(funcoes, filtros).filter((f) => (!f.inicio || f.inicio <= hoje) && (!f.fim || f.fim >= hoje));
    const html = vigentes.map((f) => {
      const p = pessoas.find((x) => x.id === f.pessoa);
      return p ? card.pessoa(p, f.funcao) : "";
    }).join("");
    return { html, total: vigentes.length, classe: "grade-pessoas" };
  },

  /* Grade semanal de um laboratório: aulas (aba turmas) + atendimentos de monitoria (aba monitorias), nas faixas do ICEA. */
  horarios: async ({ filtros, semMonitores = false }) => {
    const [turmas, monitorias, pessoas] = await Promise.all([carregarAba("turmas"), carregarAba("monitorias"), carregarAba("pessoas")]);
    const hoje = hojeIso();
    const vigente = (l) => (!l.inicio || l.inicio <= hoje) && (!l.fim || l.fim >= hoje);
    const aulas = filtrar(turmas, filtros).filter(vigente).map((t) => ({ ...t, tipo: "aula" }));
    const atendimentos = filtrar(monitorias, filtros).filter(vigente).map((m) => ({ ...m, tipo: "monitoria" }));
    if (!aulas.length && !atendimentos.length) return { html: "", total: 0, classe: "grade-horarios" };
    const grade = montarGrade([...aulas, ...atendimentos]);
    const comSabado = grade.some((linha) => linha[5].length);
    const dias = diasGrade.slice(0, comSabado ? 6 : 5);
    const curto = (d) => d.replace("-feira", "");
    const nomeDe = (id) => pessoas.find((p) => p.id === id)?.nome ?? "";
    // "Dr. Igor Dias Neto De Souza" → "Igor" (sem título).
    const primeiroNome = (nome) => nome.replace(/^((Profa?|Dra?|Ma?e?|Me|Ma|Esp)\.?\s+)+/i, "").split(/\s+/)[0] ?? "";
    const celula = (lista) => lista.map((e) => {
      const cod = codigoDisciplina(e.disciplina);
      const dica = [e.tipo === "aula" ? "Aula" : "Monitoria", e.disciplina, e.turma, e.tipo === "aula" ? nomeDe(e.professor) : nomeDe(e.monitor)].filter(Boolean).join(" · ");
      // Professor: "Prof(a). Igor"; monitor: só o primeiro nome.
      const pessoa = pessoas.find((p) => p.id === (e.tipo === "aula" ? e.professor : e.monitor));
      const nome = primeiroNome(pessoa?.nome ?? "");
      const quem = nome && e.tipo === "aula" && pessoa.vinculo === "Docente" ? `Prof(a). ${nome}` : nome;
      return `<span class="horario-item ${e.tipo === "aula" ? "horario-aula" : "horario-monitoria"}" style="--cor: ${corDisciplina(e.disciplina)}" title="${esc(dica)}">${e.tipo === "aula" ? "" : "Mon. "}${esc(cod)}${quem ? `<small>${esc(quem)}</small>` : ""}</span>`;
    }).join("");
    const linhas = faixas.map((f, i) => f.intervalo
      ? `<tr class="horario-intervalo"><th scope="row">${f.inicio}</th><th>${f.fim}</th><td colspan="${dias.length}"></td></tr>`
      : `<tr><th scope="row">${f.inicio}</th><th>${f.fim}</th>${dias.map((_, d) => `<td>${celula(grade[i][d])}</td>`).join("")}</tr>`).join("");
    // Legenda: cor + código + nome completo + professor(es).
    const porCodigo = new Map();
    for (const e of [...aulas, ...atendimentos]) {
      const cod = codigoDisciplina(e.disciplina);
      const item = porCodigo.get(cod) ?? { nome: e.disciplina, cor: corDisciplina(e.disciplina), profs: new Set() };
      if (e.tipo === "aula" && nomeDe(e.professor)) item.profs.add(nomeDe(e.professor));
      porCodigo.set(cod, item);
    }
    const legenda = [...porCodigo.entries()].map(([cod, d]) => {
      const nome = d.nome.includes(" - ") ? d.nome.split(" - ").slice(1).join(" - ") : "";
      return `<li style="--cor: ${d.cor}"><strong>${esc(cod)}</strong>${nome ? `<span>${esc(nome)}</span>` : ""}${d.profs.size ? `<small>${esc([...d.profs].join(", "))}</small>` : ""}</li>`;
    }).join("");
    // Monitores: um card por monitor, com as disciplinas que atende.
    const porMonitor = new Map();
    for (const m of atendimentos) porMonitor.set(m.monitor, new Set([...(porMonitor.get(m.monitor) ?? []), codigoDisciplina(m.disciplina)]));
    const monitores = [...porMonitor].map(([id, discs]) => { const p = pessoas.find((x) => x.id === id); return p ? card.pessoa(p, `Monitor(a) · ${[...discs].join(", ")}`) : ""; }).join("");
    const semestres = [...new Set([...aulas, ...atendimentos].map((e) => e.semestre).filter(Boolean))].sort();
    const html = `
    <div class="horarios-topo">
      ${semestres.length ? `<strong class="horarios-semestre">Horário ${esc(semestres.join(" e "))}</strong>` : ""}
      <span class="horarios-chave"><span class="horario-item horario-aula" style="--cor:#555">Aula</span><span class="horario-item horario-monitoria" style="--cor:#555">Mon. = monitoria</span></span>
    </div>
    <div class="horarios-corpo">
      <div class="laboratorio-agenda-rolagem" role="region" aria-label="Horário semanal do laboratório" tabindex="0">
        <table class="horario-grade">
          <thead><tr><th scope="col">Início</th><th scope="col">Fim</th>${dias.map((d) => `<th scope="col">${curto(d)}</th>`).join("")}</tr></thead>
          <tbody>${linhas}</tbody>
        </table>
      </div>
      ${legenda ? `<aside class="horarios-legenda-lateral" aria-label="Disciplinas"><h3>Disciplinas</h3><ul class="horarios-disciplinas">${legenda}</ul></aside>` : ""}
    </div>
    ${monitores && !semMonitores ? `<h2 class="subtitulo">Monitores</h2><div class="grade-pessoas">${monitores}</div>` : ""}`;
    return { html, total: aulas.length + atendimentos.length, classe: "grade-horarios" };
  },

  documentos: async ({ filtros, fonte }) => {
    const linhas = ordenarDocumentos(filtrar(await carregarAba("documentos", fonte), filtros));
    return { html: linhas.map(card.documentos).join(""), total: linhas.length, classe: "lista-documentos", tag: "ul" };
  }
};

async function montar(el) {
  const { lista, vazio = "Nada publicado por enquanto." } = el.dataset;
  const filtros = JSON.parse(el.dataset.filtros || "{}");
  const limite = el.dataset.limite ? Number(el.dataset.limite) : undefined;
  try {
    if (el.dataset.organizarDocentes === "true") {
      const pessoas = filtrar(await carregarAba("pessoas"), filtros);
      montarDocentes(el, pessoas, card.pessoa);
      el.removeAttribute("aria-busy");
      return;
    }
    const { html, total, classe, tag = "div" } = await tipos[lista]({ filtros, limite, fonte: el.dataset.fonte, semMonitores: el.dataset.semMonitores === "true" });
    el.innerHTML = total ? `<${tag} class="${classe}">${html}</${tag}>` : `<p class="lista-vazia">${esc(vazio)}</p>`;
    // Sem dados: esconde o bloco inteiro (e o atalho que aponta para ele), se pedido.
    if (!total && el.dataset.ocultarSeVazio) {
      const bloco = el.closest(el.dataset.ocultarSeVazio);
      if (bloco) {
        bloco.hidden = true;
        if (bloco.id) document.querySelectorAll(`a[href="#${bloco.id}"]`).forEach((a) => { (a.closest("li") ?? a).hidden = true; });
      }
    }
  } catch (erro) {
    console.error(erro);
    el.innerHTML = '<p class="lista-vazia lista-erro">Não foi possível carregar estas informações agora. Tente recarregar a página.</p>';
  }
  el.removeAttribute("aria-busy");
}

document.querySelectorAll("[data-lista]").forEach(montar);
