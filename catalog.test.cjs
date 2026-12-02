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
const specifications = require('./specifications.json').models;
const summaryModule = { exports: {} };
const summaryCode = ts.transpileModule(fs.readFileSync(path.join(__dirname, 'spec-summary.ts'), 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
}).outputText;
vm.runInNewContext(summaryCode, { exports: summaryModule.exports, require });
const versionModule = { exports: {} };
const versionCode = ts.transpileModule(fs.readFileSync(path.join(__dirname, 'versions.ts'), 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
}).outputText;
vm.runInNewContext(versionCode, {
  exports: versionModule.exports, URL, __TRIM_SUMMARY__: summaryModule.exports.trimSummary,
  require: name => name === './content' ? data.exports : require(name),
});
const { versions, byKey, matchesTrim, readComparison, hasDifference } = versionModule.exports;

test('filters intersect at trim level with inclusive price and CLTC electric-only range', () => {
  const filters = { budget: '20', seats: '5', range: '200' };
  const matches = [...byKey.values()].filter(v => matchesTrim(v, filters));
  assert.equal(matches.length, 15);
  assert.equal(new Set(matches.map(v => v.model.id)).size, 5);
  assert.ok(matches.some(v => v.range === 200));
  assert.ok(matches.some(v => v.model.power === '纯电'));
  assert.ok(!matches.some(v => v.model.power === '燃油'));
  assert.ok(!matches.some(v => v.trim.name === '四驱性能Ultra' && v.model.id === '07gt'));
  const tcr = versions.get('03plus')[1];
  assert.ok(matchesTrim(tcr, { budget: '42.03', seats: '2', range: '' }));
  assert.ok(!matchesTrim(tcr, { budget: '42.02', seats: '2', range: '' }));
});

test('migrates legacy trim choices, validates saved keys and retains same-series columns', () => {
  const options = versions.get('10emp');
  const two = options.slice(1, 3).map(v => v.key);
  const migrated = readComparison(null, '["10emp"]', '{"10emp":"240四驱 Ultra"}');
  assert.equal(migrated[0], two[1]);
  assert.deepEqual(Array.from(readComparison(JSON.stringify([...two, two[1], 'bad']), null, null)), Array.from(two));
  assert.equal(readComparison('[]', '["10emp"]', null).length, 0);
  assert.equal(readComparison(null, '["bad","07gt","10emp","01","05plus"]', '{}').length, 3);
});

test('difference mode requires two distinct known values', () => {
  assert.equal(hasDifference(['标配', '标配', null]), false);
  assert.equal(hasDifference([null, '选装']), false);
  assert.equal(hasDifference(['标配', '未配备', null]), true);
});

test('each catalog vehicle has sourced, aligned version-specific data', () => {
  for (const model of models) {
    const slug = new URL(model.official).pathname.split('/').pop();
    const sheet = specifications[slug];
    assert.ok(sheet && sheet.trims.length, slug);
    assert.equal(new Set(sheet.trims.map(t => t.name)).size, sheet.trims.length);
    assert.ok(sheet.trims.every(trim => trim.name && trim.price && new URL(trim.url || sheet.url).protocol === 'https:'));
    const rows = Object.values(sheet.groups).flatMap(group => Object.values(group));
    assert.ok(rows.length > 100, slug);
    for (const values of rows) assert.equal(values.length, sheet.trims.length, slug);
    const seats = new Set(sheet.groups['基本参数']['承载人数'].map(Number));
    assert.deepEqual(seats, new Set([].concat(model.seats)), slug);
  }
});

test('distinct trims retain their own data and price basis', () => {
  assert.deepEqual(specifications.new03jia.groups['基本参数']['承载人数'], ['5', '2']);
  assert.equal(specifications['10'].trims[1].name, '240四驱 Max');
  assert.equal(specifications['10'].trims[2].price, '18.98 万元');
  assert.match(specifications['900l'].title, /预售/);
  assert.equal(specifications['05jia'].trims.length, 3);
  assert.equal(specifications['05jia'].trims[0].price, '22.68 万元');
});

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
