const normalizar = (valor) => String(valor ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function hojeBrasil() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
}

export function filtrarPublicacoes(tipo, publicacoes, filtros = {}, hoje = hojeBrasil()) {
  const { texto = "", origem = "", de = "", ate = "" } = filtros;
  const buscaPeriodo = Boolean(de || ate);
  const termo = normalizar(texto.trim());
  return publicacoes.filter((p) => {
    const inicio = tipo === "noticias" ? p.data : p.data_inicio;
    const fim = tipo === "noticias" ? p.data : (p.data_fim || p.data_inicio);
    if (!buscaPeriodo && (tipo === "noticias" ? p.data_expiracao && p.data_expiracao < hoje : fim < hoje)) return false;
    return (!termo || normalizar(p.titulo).includes(termo))
      && (!origem || p.origem === origem)
      && (!de || fim >= de)
      && (!ate || inicio <= ate);
  });
}
