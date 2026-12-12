import { test } from "node:test";
import assert from "node:assert/strict";
import { urlFoto } from "./formatos.js";

test("converte links compartilhados do Drive em URLs de imagem", () => {
  assert.equal(
    urlFoto("https://drive.google.com/file/d/abc-123_DEF/view?usp=sharing"),
    "https://drive.google.com/thumbnail?id=abc-123_DEF&sz=w400"
  );
  assert.equal(
    urlFoto("https://drive.google.com/file/d/abc/view?resourcekey=chave-123"),
    "https://drive.google.com/thumbnail?id=abc&sz=w400&resourcekey=chave-123"
  );
});

test("preserva outros links de imagem", () => {
  const link = "https://example.org/foto.png";
  assert.equal(urlFoto(link), link);
  assert.equal(urlFoto("https://drive.google.com.example.org/file/d/abc/view"), "https://drive.google.com.example.org/file/d/abc/view");
});
