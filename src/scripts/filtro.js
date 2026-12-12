/* Filtro por texto e origem sobre os cards já montados por listas.js. */
const tirarAcento = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

document.querySelectorAll("form[data-filtro-para]").forEach((form) => {
  const alvo = document.querySelector(form.dataset.filtroPara);
  form.addEventListener("submit", (e) => e.preventDefault());
  const aplicar = () => {
    const texto = tirarAcento(form.texto.value.trim());
    const origem = form.origem.value;
    alvo.querySelectorAll("article").forEach((card) => {
      const ok = tirarAcento(card.textContent).includes(texto)
        && (!origem || card.querySelector(".etiqueta")?.textContent === origem);
      card.hidden = !ok;
    });
  };
  form.addEventListener("input", aplicar);
});
