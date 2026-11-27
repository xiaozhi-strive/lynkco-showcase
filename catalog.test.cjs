const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const { test } = require('node:test');
const reference = require('./catalog-reference.json');
const compiled = ts.transpileModule(fs.readFileSync(path.join(__dirname, 'content.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
}).outputText;
const data = { exports: {} };
vm.runInNewContext(compiled, {
  exports: data.exports,
  require: name => { assert.ok(name.endsWith('.webp')); return name; },
});
const { models, heroIds } = data.exports;

test('covers every distinct vehicle in the official China catalog snapshot', () => {
  const expected = reference.models.map(m => m.path).sort();
  const actual = Array.from(models, m => new URL(m.official).pathname.toLowerCase()).sort();
  assert.deepEqual(actual, expected);
  assert.equal(new Set(models.map(m => m.id)).size, models.length);
});
test('07 GT appears first on the home page with its own travel body and assets', () => {
  const gt = models.find(m => m.id === '07gt');
  assert.ok(gt, '07 GT is missing');
  assert.equal(heroIds[0], gt.id);
  assert.equal(gt.category, '旅行车');
  assert.equal(gt.power, '电混');
  assert.match(gt.image, /07gt-thumb/);
  assert.match(gt.scene, /07gt-hero/);
});
test('different powertrains and seating versions keep distinct routes', () => {
  assert.equal(models.find(m => m.id === '10').power, '纯电');
  assert.equal(models.find(m => m.id === '10emp').power, '电混');
  assert.equal(models.find(m => m.id === '900').seats, 6);
  assert.equal(models.find(m => m.id === '900dwz').seats, 5);
  assert.equal(models.find(m => m.id === '900l').seats, 7);
  assert.equal(models.find(m => m.id === '09mhevs').seats, 5);
  assert.equal(models.find(m => m.id === '09mhev').seats, 7);
});
test('every model and featured slide has local images and complete content', () => {
  for (const model of models) {
    for (const key of ['name', 'number', 'headline', 'tagline', 'description', 'sceneLabel']) assert.ok(model[key], `${model.id}: missing ${key}`);
    for (const key of ['image', 'scene']) assert.ok(fs.statSync(path.join(__dirname, model[key])).size > 1000, `${model.id}: missing ${key}`);
    assert.equal(new URL(model.official).origin, 'https://www.lynkco.com.cn');
  }
  for (const id of heroIds) assert.ok(models.some(m => m.id === id));
});
