import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { linksPessoa } from "./links-pessoa.js";

test("renderiza apenas links preenchidos, com nomes acessíveis e URLs escapadas", () => {
  const html = linksPessoa({
    nome: "Ana & Bruno",
    lattes: "http://lattes.cnpq.br/123",
    linkedin: "https://linkedin.com/in/ana?x=1&y=2",
    site: "https://example.org/"
  });
  assert.match(html, /aria-label="Links de Ana &amp; Bruno"/);
  assert.match(html, /aria-label="Currículo Lattes"/);
  assert.match(html, /aria-label="LinkedIn"/);
  assert.match(html, /href="https:\/\/linkedin\.com\/in\/ana\?x=1&amp;y=2"/);
  assert.match(html, /aria-label="Site"/);
  assert.doesNotMatch(html, /aria-label="GitHub"/);
  assert.equal(linksPessoa({ nome: "Sem links" }), "");
});

test("não cria links com protocolo inseguro ou URL inválida", () => {
  const warn = mock.method(console, "warn", () => {});
  try {
    const html = linksPessoa({ nome: "Ana", lattes: "javascript:alert(1)", github: "não é URL" });
    assert.equal(html, "");
    assert.equal(warn.mock.callCount(), 2);
  } finally {
    warn.mock.restore();
  }
});
