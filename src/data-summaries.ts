// Dataページの3行まとめと、データセットの構造化データ。中身は data-summaries.json。
import summaries from './data-summaries.json';
import { abs, publisher } from './seo';

export type DataSummaryEntry = (typeof summaries)[keyof typeof summaries];

// 本番には運営者が確認したもの（approved: true）だけを出す。下書きはプレビューと npm run dev でだけ見える。
const showDrafts = import.meta.env.DEV || process.env.VERCEL_ENV === 'preview';

export function getDataSummary(slug: string): DataSummaryEntry | undefined {
  const entry = (summaries as Record<string, DataSummaryEntry>)[slug];
  return entry && (entry.approved || showDrafts) ? entry : undefined;
}

export const attribution = (s: DataSummaryEntry) =>
  `「${s.source.survey}」${s.source.table}（${s.source.publisher}）（${s.source.url}）を加工して作成`;

export function datasetLd(s: DataSummaryEntry, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: s.name,
    description: s.conclusion,
    inLanguage: 'ja',
    url: abs(path),
    dateCreated: s.created,
    creator: publisher,
    license: s.license.url,
    creditText: attribution(s),
    isBasedOn: {
      '@type': 'CreativeWork',
      name: `${s.source.survey} ${s.source.table}`,
      url: s.source.url,
      publisher: { '@type': 'GovernmentOrganization', name: s.source.publisher },
    },
  };
}
