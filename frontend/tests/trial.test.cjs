const test = require('node:test');
const assert = require('node:assert/strict');
const trial = import('../src/lib/trial.mjs');
const empty = ['','','',''];
const first = ['60','40','0','1'];
test('Aucun chiffre de résultat avant une saisie complète', async () => {
  const { comparison } = await trial;
  assert.equal(comparison([empty]).sums, undefined);
  for (const value of ['','0','-1','1.5','2e3','1000000']) {
    assert.equal(comparison([first,[value,'23','0','1']]).invalid,true);
  }
});
test('Cumul des tâches et prise en compte d’une hausse des erreurs', async () => {
  const {comparison} = await trial;
  const result = comparison([first,empty,['30','20','1','1']]);
  assert.deepEqual(result.sums,[90,60,1,2]);
  assert.equal(result.complete,2);
  assert.equal(result.seconds,30);
  assert.equal(result.errors,-1);
});
test('Les ralentissements et égalités restent visibles', async () => {
  const {comparison} = await trial;
  assert.equal(comparison([['8','20','0','0']]).seconds,-12);
  assert.equal(comparison([['5','5','1','1']]).seconds,0);
});
