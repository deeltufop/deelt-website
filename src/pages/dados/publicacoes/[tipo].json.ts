import { publicacoes } from "../../../scripts/publicacoes.js";

export function getStaticPaths() {
  return ["noticias", "eventos"].map((tipo) => ({ params: { tipo } }));
}

export async function GET({ params }) {
  const dados = (await publicacoes(params.tipo)).map(({ id, meta }) => ({ ...meta, id }));
  return new Response(JSON.stringify(dados), { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
