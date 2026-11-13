import assert from "node:assert/strict";
import test from "node:test";

async function home() {
  const { default: worker } = await import("../dist/server/index.js");
  return (await worker.fetch(new Request("https://felipe-lima.test/"), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} })).text();
}

test("all six service offers and conversion paths are available in server HTML without animation", async () => {
  const html = await home();
  for (const text of ["Sites &amp; experiências digitais", "Sistemas &amp; plataformas", "Automação &amp; IA", "E-commerce", "Integrações &amp; APIs", "Performance &amp; evolução"]) assert.ok(html.includes(text), text);
  assert.equal((html.match(/class="solution-chapter"/g) ?? []).length, 3);
  assert.equal((html.match(/<details><summary>/g) ?? []).length, 6);
  assert.match(html, /href="\/servicos"/);
  assert.match(html, /href="\/portfolio"/);
  assert.match(html, /data-budget-wizard/);
  assert.match(html, /wa\.me\/5511989954030/);
  assert.match(html, /mailto:contato\.femachado1@gmail\.com/);
});

test("unproduced opening never blocks the server-rendered home or requests missing files", async () => {
  const html = await home();
  assert.match(html, /class="cinematic-hero"/);
  assert.match(html, /transformation-poster\.webp/);
  assert.doesNotMatch(html, /creation-opening|class="opening-film|site-opening-lockup/);
  assert.match(html, /Pular para o conteúdo/);
  assert.match(html, /Navegação sem JavaScript/);
});
