import snapshot from './specifications.json';

export type Trim = { name: string; description: string; price: string; url?: string };
export type Groups = Record<string, Record<string, (string | null)[]>>;
type Sheet = { title: string; url: string; trims: Trim[]; groups: Groups };
export type Summary = {
  trims: Trim[];
  presale: boolean;
  seats: (string | null)[];
  electricRange?: (string | null)[];
  bevRange?: (string | null)[];
};

// Vite embeds only the fields needed by the inventory and the saved shortlist.
const sheets: Record<string, Sheet> = snapshot.models;
export const trimSummary: Record<string, Summary> = Object.fromEntries(Object.entries(sheets).map(([slug, sheet]) => {
  const electric = sheet.groups['电池、电机与充电'];
  return [slug, {
    trims: sheet.trims,
    presale: sheet.title.includes('预售'),
    seats: sheet.groups['基本参数']['承载人数'],
    electricRange: electric?.['CLTC工况纯电续航里程 (km)'],
    bevRange: electric?.['CLTC综合工况续航里程 (km)'],
  }];
}));
