const test = require("node:test");
const assert = require("node:assert/strict");
const { inspect, scan } = require("./check-surface.cjs");

for (const directory of ["src", "public", "api"]) {
  test(directory + " ne contient que des contenus destinés à la vitrine", () => {
    assert.deepEqual(scan(directory), []);
  });
}

test("un montant ou une offre en français ou arabe est détecté même dans un lien ou une balise cachée", () => {
  for (const sample of [
    '<div hidden>1\u202f234 DH</div>', "١٢٣ د.م.", "التَّكلفة", "عرض سعر",
    "?text=" + encodeURIComponent("Mon budget"), String.raw`"\u0074arifs"`,
    '<meta name="description" content="Prix indicatif">',
  ]) assert.ok(inspect("fixture.html", Buffer.from(sample)).length > 0, sample);
});

test("distingue les éléments du produit des mots techniques ordinaires", () => {
  const script = body => inspect("main.js", Buffer.from(body));
  for (const sample of ["#logiciel", "notre prototype", "tableau de bord", "التطبيق",
    "عرض توضيحي", "prototype-ar.a10b.webp", "#application", "data:image/png;base64,abc",
    "//# sourceMappingURL=foo.map"]) {
    assert.ok(script(sample).length > 0, sample);
  }
  assert.deepEqual(script('Object.prototype; "application/json"; "application/ld+json"'), []);
});

test("bloque les archives, cartes de code, médias inconnus et documents non relus", () => {
  for (const name of ["archive.zip", "main.js.map", "vue.webp", "logo.png", "details.pdf",
    "copie.csv", "animation.mp4", ".env"]) {
    assert.ok(inspect(name, Buffer.from("contenu fictif")).length > 0, name);
  }
});
