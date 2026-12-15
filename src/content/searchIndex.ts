import { getAnalysisEntries, getAnalysisPath } from './analysis';
import { getCategoryBySlug } from './categories';
import { deepResearchTags, formatYearMonth, getCategoryLabel } from '../data-categories';
import titleOverrides from '../data-titles.json';
import { suiteTools } from '../suite-tools';
import { getTecReportPath, tecReports } from '../tec-reports';

export type SearchSection = 'reference' | 'data' | 'deep-research' | 'suite' | 'tec-report' | 'skills';

export interface SearchItem {
  section: SearchSection;
  sectionLabel: string;
  title: string;
  description: string;
  href: string;
  searchText: string;
}

const dashboardModules = import.meta.glob('../dashboards/**/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const deepResearchModules = import.meta.glob('../Deep-Research/**/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const overrides = titleOverrides as Record<string, string>;

function extractTitle(html: string, fallback: string) {
  const match = html.match(/<h1>([\s\S]*?)<\/h1>/);
  return match ? match[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : fallback;
}

function titleFor(key: string, html: string, fallback: string) {
  return overrides[key]?.trim() || extractTitle(html, fallback);
}

function deepResearchLabel(slug: string) {
  return deepResearchTags.find((tag) => tag.slug === slug)?.label ?? slug;
}

export async function getSearchIndex(): Promise<SearchItem[]> {
  const analysisEntries = await getAnalysisEntries();

  const referenceItems: SearchItem[] = analysisEntries.map((entry) => {
    const category = getCategoryBySlug(entry.data.category)?.title ?? '';
    const tags = entry.data.tags.join(' ');
    return {
      section: 'reference',
      sectionLabel: 'Reference',
      title: entry.data.title,
      description: entry.data.description,
      href: getAnalysisPath(entry),
      searchText: `${entry.data.title} ${entry.data.description} ${category} ${tags}`,
    };
  });

  const dataItems: SearchItem[] = Object.entries(dashboardModules).map(([path, html]) => {
    const rel = path.replace('../dashboards/', '').replace(/\.html$/, '');
    const category = rel.split('/')[0] ?? '';
    const title = titleFor(`dashboards/${rel}`, html, rel);
    const categoryLabel = getCategoryLabel(category);
    return {
      section: 'data',
      sectionLabel: 'Data',
      title,
      description: categoryLabel,
      href: `/data/${rel}/`,
      searchText: `${title} ${categoryLabel}`,
    };
  });

  const researchItems: SearchItem[] = Object.entries(deepResearchModules).map(([path, html]) => {
    const rel = path.replace('../Deep-Research/', '').replace(/\.html$/, '');
    const segments = rel.split('/');
    const tag = deepResearchLabel(segments[0] ?? '');
    const month = /^\d{4}-\d{2}$/.test(segments[1] ?? '') ? formatYearMonth(segments[1]) : '';
    const title = titleFor(`Deep-Research/${rel}`, html, rel);
    return {
      section: 'deep-research',
      sectionLabel: 'Deep Research',
      title,
      description: [tag, month].filter(Boolean).join(' / '),
      href: `/reports/${rel}/`,
      searchText: `${title} ${tag} ${month}`,
    };
  });

  const suiteToolItems: SearchItem[] = suiteTools.map((tool) => ({
    section: 'suite',
    sectionLabel: 'Suite',
    title: tool.name,
    description: tool.summary,
    href: tool.pageUrl ?? `/suite/#tool-${tool.slug}`,
    searchText: [tool.name, tool.summary, ...tool.keywords].join(' '),
  }));

  const suiteItems: SearchItem[] = [
    ...suiteToolItems,
    {
      section: 'suite',
      sectionLabel: 'Suite',
      title: 'AUL Tools',
      description: 'AUL DoXのツールに関する記事・解説',
      href: '/wiki/aul-tools/tools-index/',
      searchText: 'AUL Tools AUL DoX ツール 記事 解説',
    },
    {
      section: 'suite',
      sectionLabel: 'Suite',
      title: 'GASツール',
      description: 'Google Apps Scriptによる業務改善の開発記録',
      href: '/wiki/gas-tools/gas-index/',
      searchText: 'GAS Google Apps Script 業務改善 開発記録 ツール',
    },
  ];

  const tecReportItems: SearchItem[] = tecReports.map((report) => ({
    section: 'tec-report',
    sectionLabel: 'Tech Report',
    title: report.title,
    description: report.description,
    href: getTecReportPath(report),
    searchText: [report.number, report.title, report.description, ...report.keywords].join(' '),
  }));

  const skillsItems: SearchItem[] = [
    {
      section: 'skills',
      sectionLabel: 'Skills',
      title: 'AUL DoX Skills',
      description: 'Tech Reportと介護福祉FDE認定資格',
      href: '/skills/',
      searchText: 'AUL DoX Skills スキル Tech Report 介護福祉FDE 認定資格',
    },
    {
      section: 'skills',
      sectionLabel: 'Skills',
      title: '介護福祉FDE認定資格｜職務定義・基本原則 v1.0',
      description: '介護福祉FDE（Welfare FDE）の定義、11の能力領域、職務プロセス、職業倫理、AIガバナンス、認定資格制度の基本方針',
      href: '/skills/welfare-fde/',
      searchText: '介護福祉FDE Welfare FDE Forward Deployed Engineer 認定資格 職務定義 基本原則 HITL AIガバナンス 職業倫理 能力領域',
    },
  ];

  return [...referenceItems, ...dataItems, ...researchItems, ...suiteItems, ...tecReportItems, ...skillsItems];
}
