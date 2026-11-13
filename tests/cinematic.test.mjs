import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function request(pathname) {
  const { default: worker } = await import("../dist/server/index.js");
  return worker.fetch(new Request(`https://felipe-lima.test${pathname}`), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("portfolio is available without client rendering and links to all four real projects", async () => {
  const response = await request("/portfolio");
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const host of ["aura-pilates-qmew.vercel.app", "estetica-nascimento.vercel.app", "dra-ingrid-macedo.vercel.app", "gislene-santos-site.vercel.app"]) assert.ok(html.includes(`https://${host}/`));
  assert.match(html, /Radar de Leads/);
  assert.match(html, /Composição conceitual do fluxo/);
  assert.match(html, /wa\.me\/5511989954030/);
  assert.match(html, /href="\/portfolio"/);
  for (const slug of ["aura-pilates", "estetica-nascimento", "dra-ingrid-macedo", "gislene-santos"]) {
    for (const size of ["", "-640", "-1080"]) assert.ok((await stat(new URL(`../public/images/portfolio/${slug}-desktop${size}.webp`, import.meta.url))).size > 1000);
  }
});

test("home provides immediate content, poster and direct contact before JavaScript", async () => {
  const html = await (await request("/")).text();
  assert.match(html, /Sua próxima fase/);
  assert.match(html, /Conhecer nossos projetos/);
  assert.match(html, /transformation-poster\.webp/);
  assert.match(html, /preload="none"/);
  assert.doesNotMatch(html, /data-site-opening|__fldOpeningStartedAt/);
  assert.match(html, /Navegação sem JavaScript/);
  assert.match(await (await request("/sitemap.xml")).text(), /https:\/\/felipe-lima\.test\/portfolio/);
});

test("original movies have fast-start MP4 containers and modest download sizes", async () => {
  for (const version of ["desktop", "mobile"]) {
    const movie = await readFile(new URL(`../public/media/transformation-${version}.mp4`, import.meta.url));
    assert.equal(movie.toString("ascii", 4, 8), "ftyp");
    assert.ok(movie.indexOf(Buffer.from("moov")) < movie.indexOf(Buffer.from("mdat")), "metadata must precede video data");
    assert.ok(movie.length > 100_000 && movie.length < 3_000_000);
  }
});
