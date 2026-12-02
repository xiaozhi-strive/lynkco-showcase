import { models, type Model } from './content';
import type { Summary } from './spec-summary';

declare const __TRIM_SUMMARY__: Record<string, Summary>;
export const compareLimit = 3;
export const compareStorage = 'lynkco-showcase-compare-v2';

function numeric(value: string | null | undefined) {
  if (!value?.trim()) return null;
  const result = Number(value);
  return Number.isFinite(result) ? result : null;
}

function versionsOf(model: Model) {
  const slug = new URL(model.official).pathname.split('/').pop()!;
  const sheet = __TRIM_SUMMARY__[slug];
  const ranges = model.power === '纯电' ? sheet.bevRange : sheet.electricRange;
  return sheet.trims.map((trim, index) => ({
    key: model.id + ':' + trim.name,
    model, slug, trim, index,
    seats: numeric(sheet.seats[index]),
    price: numeric(trim.price.replace(/万元$/, '').trim()),
    priceType: sheet.presale ? '预售价' : trim.url ? '历史指导价' : '指导价',
    range: numeric(ranges?.[index]),
  }));
}

export type Version = ReturnType<typeof versionsOf>[number];
export const versions = new Map(models.map(model => [model.id, versionsOf(model)]));
export const byKey = new Map([...versions.values()].flat().map(version => [version.key, version]));

export function readComparison(raw: string | null, legacyIds: string | null, legacyTrims: string | null) {
  function parse(rawValue: string | null): unknown {
    try { return JSON.parse(rawValue ?? 'null'); } catch { return null; }
  }
  const current = parse(raw);
  if (Array.isArray(current)) return [...new Set(current.filter((k): k is string => typeof k === 'string' && byKey.has(k)))].slice(0, compareLimit);
  const ids = parse(legacyIds);
  const remembered = parse(legacyTrims);
  if (!Array.isArray(ids)) return [];
  return [...new Set(ids)].flatMap(id => {
    const choices = versions.get(id);
    if (!choices) return [];
    const name = remembered && typeof remembered === 'object' ? (remembered as Record<string, unknown>)[id] : undefined;
    return (choices.find(v => v.trim.name === name) ?? choices[0]).key;
  }).slice(0, compareLimit);
}

export type TrimFilters = { budget: string; seats: string; range: string };
export const unrestricted: TrimFilters = { budget: '', seats: '', range: '' };
export function matchesTrim(version: Version, filters: TrimFilters) {
  return (!filters.budget || (version.price != null && version.price <= Number(filters.budget)))
    && (!filters.seats || version.seats === Number(filters.seats))
    && (!filters.range || (version.range != null && version.range >= Number(filters.range)));
}

export function hasDifference(values: (string | null | undefined)[]) {
  const known = values.filter((value): value is string => value != null);
  return new Set(known).size > 1;
}
