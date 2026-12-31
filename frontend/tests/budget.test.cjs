const test = require("node:test");
const assert = require("node:assert/strict");
const budget = import("../src/lib/budget.mjs");

test("Les deux premiers postes sont compris. Le cas tarifaire de référence donne 6 200 DH.", async () => {
  const {estimate} = await budget;
  for (const seats of [1, 2]) {
    const order = {plan: "standard", seats};
    assert.equal(estimate(order).initial, 5900);
    assert.equal(estimate({...order, model:true}).initial, 6200);
  }
});
test("L’aide annuelle est distincte du prix initial. Aucun doublon avec le sur-mesure.", async () => {
  const {estimate} = await budget;
  for (const plan of ["standard", "custom"]) for (let seats = 1; seats <= 5; seats++) {
    for (let bits = 0; bits < 8; bits++) {
      const current = estimate({plan,seats,model:bits&1,session:bits&2,support:bits&4});
      const base = plan === "standard" ? 5900 + (bits&1 ? 300 : 0) : 7500;
      assert.equal(current.initial,base + (bits&2 ? 500 : 0) + Math.max(seats-2,0)*1000);
      assert.equal(current.annual,bits&4 ? 1200 : 0);
    }
  }
});
test("Aucun prix automatique pour les prestations sur étude ou une configuration inconnue", async () => {
  const {estimate} = await budget;
  for (const plan of ["stockage","accompagnement","", "constructor"]) assert.equal(estimate({plan,seats:1}),null);
  for (const seats of [0,6,2.5,"trop",undefined]) assert.equal(estimate({plan:"standard",seats}),null);
});
