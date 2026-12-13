import { carregarPublicacoes, cardNoticia, cardEvento } from "./cards-publicacoes.js";
import { filtrarPublicacoes, hojeBrasil } from "./busca-publicacoes.js";
import { dataLonga } from "./formatos.js";
import { sim } from "./planilha.js";

document.querySelectorAll("[data-explorar-publicacoes]").forEach(async (raiz) => {
  const tipo = raiz.dataset.explorarPublicacoes;
  const form = raiz.querySelector("form");
  const texto = form.querySelector('[name="texto"]');
  const origem = form.querySelector('[name="origem"]');
  const de = form.querySelector('[name="de"]');
  const ate = form.querySelector('[name="ate"]');
  const erroPeriodo = raiz.querySelector("[data-erro-periodo]");
  const resultados = raiz.querySelector("[data-resultados]");
  const tituloResultados = raiz.querySelector("[data-titulo-resultados]");
  const tituloMes = raiz.querySelector(".calendario-mes");
  const dias = raiz.querySelector(".calendario-dias");
  let [ano, mes] = hojeBrasil().split("-").map(Number);
  let publicacoes;
  try {
    publicacoes = await carregarPublicacoes(tipo);
  } catch (erro) {
    console.error(erro);
    resultados.innerHTML = '<p class="lista-vazia lista-erro">Não foi possível carregar as publicações. Tente recarregar a página.</p>';
    raiz.removeAttribute("aria-busy");
    return;
  }

  const desenhar = () => {
    const invalido = Boolean(de.value && ate.value && de.value > ate.value);
    erroPeriodo.hidden = !invalido;
    if (invalido) {
      resultados.innerHTML = "";
      if (dias) dias.innerHTML = "";
      return;
    }
    const filtros = { texto: texto.value, origem: origem?.value || "", de: de.value, ate: ate.value };
    const linhas = filtrarPublicacoes(tipo, publicacoes, filtros);
    if (tipo === "noticias") {
      linhas.sort((a, b) => sim(b.destaque) - sim(a.destaque) || b.data.localeCompare(a.data));
      resultados.innerHTML = linhas.length ? `<div class="grade-noticias">${linhas.map(cardNoticia).join("")}</div>` : '<p class="lista-vazia">Nenhuma notícia encontrada.</p>';
      return;
    }
    linhas.sort((a, b) => a.data_inicio.localeCompare(b.data_inicio));
    tituloResultados.textContent = filtros.de || filtros.ate ? "Eventos encontrados" : "Próximos eventos";
    resultados.innerHTML = linhas.length ? `<div class="lista-eventos">${linhas.map(cardEvento).join("")}</div>` : '<p class="lista-vazia">Nenhum evento encontrado.</p>';

    const hoje = hojeBrasil();
    const primeiro = new Date(Date.UTC(ano, mes - 1, 1));
    const total = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
    const chave = `${ano}-${String(mes).padStart(2, "0")}`;
    tituloMes.textContent = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" }).format(primeiro);
    let html = "<span></span>".repeat(primeiro.getUTCDay());
    for (let dia = 1; dia <= total; dia++) {
      const iso = `${chave}-${String(dia).padStart(2, "0")}`;
      const noPeriodo = (!filtros.de || iso >= filtros.de) && (!filtros.ate || iso <= filtros.ate);
      const temEvento = noPeriodo && linhas.some((e) => e.data_inicio <= iso && (e.data_fim || e.data_inicio) >= iso);
      const selecionado = iso === filtros.de && iso === filtros.ate;
      html += `<button type="button" class="dia${iso === hoje ? " hoje" : ""}${temEvento ? " com-reuniao" : ""}${selecionado ? " selecionado" : ""}" data-dia="${iso}" aria-pressed="${selecionado}" aria-label="${dataLonga(iso)}${temEvento ? ": dia com evento" : ""}">${dia}${temEvento ? '<span class="ponto" aria-hidden="true"></span>' : ""}</button>`;
    }
    dias.innerHTML = html;
  };

  form.addEventListener("submit", (evento) => evento.preventDefault());
  const atualizarFiltros = (evento) => {
    if (dias && (evento.target === de || evento.target === ate) && evento.target.value) {
      [ano, mes] = evento.target.value.split("-").map(Number);
    }
    desenhar();
  };
  form.addEventListener("input", atualizarFiltros);
  form.addEventListener("change", atualizarFiltros);
  form.addEventListener("reset", () => {
    [ano, mes] = hojeBrasil().split("-").map(Number);
    setTimeout(desenhar, 0);
  });
  raiz.addEventListener("click", (evento) => {
    const passo = evento.target.closest("[data-passo]");
    if (passo) {
      const data = new Date(Date.UTC(ano, mes - 1 + Number(passo.dataset.passo), 1));
      ano = data.getUTCFullYear();
      mes = data.getUTCMonth() + 1;
      desenhar();
    }
    const dia = evento.target.closest("[data-dia]");
    if (dia) {
      de.value = dia.dataset.dia;
      ate.value = dia.dataset.dia;
      desenhar();
      dias.querySelector(`[data-dia="${dia.dataset.dia}"]`)?.focus();
    }
  });
  desenhar();
  raiz.removeAttribute("aria-busy");
});
