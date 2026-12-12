import { test, mock } from "node:test";
import assert from "node:assert/strict";
import { baixarDocs, idDoDocs } from "./docs.js";

test("reconhece somente links de documentos do Google Docs", () => {
  assert.equal(idDoDocs("https://docs.google.com/document/d/abc-123_DEF/edit?usp=sharing"), "abc-123_DEF");
  assert.equal(idDoDocs("https://docs.google.com.example.org/document/d/abc/edit"), "");
  assert.equal(idDoDocs("https://docs.google.com/spreadsheets/d/abc/edit"), "");
  assert.equal(idDoDocs("não é um link"), "");
});

test("exporta sem credenciais e informa falhas de acesso", async () => {
  const fetch = mock.method(globalThis, "fetch", async () => ({ ok: false, status: 403 }));
  try {
    await assert.rejects(baixarDocs("https://docs.google.com/document/d/abc/edit"), /HTTP 403/);
    assert.deepEqual(fetch.mock.calls[0].arguments, [
      "https://docs.google.com/document/d/abc/export?format=html",
      { credentials: "omit" }
    ]);
    await assert.rejects(baixarDocs("https://example.com/document/d/abc/edit"), /inválido/);
    assert.equal(fetch.mock.callCount(), 1);
  } finally {
    fetch.mock.restore();
  }
});
