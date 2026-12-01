// Referenceのカテゴリ = Dataのタブ（data-categories.json）と同じ分類 + Reference専用のカテゴリ。
// 分析記事の frontmatter `category` にタブのslug（kaigo / shogai / keiei）か、専用カテゴリのslug（ai-performance / projects / cloud / ai）を書く。
import { dataCategories } from '../data-categories';

// Dataのタブに対応しない、Reference専用のカテゴリ。Dataにタブ（空のタブ）を作らずに、記事だけの分類を増やすときはここに足す。
const referenceOnlyCategories = [
  {
    title: 'AI-Performance',
    slug: 'ai-performance',
    description: 'AIボットのアクセス（Vercel Drain）とGoogle検索（Search Console）を突き合わせた月次の分析。LLMO（生成AI向けの最適化）の動向を見る。',
  },
  {
    title: 'プロジェクト開発',
    slug: 'projects',
    description: '現場の業務を支える仕組みづくり（プロジェクト開発）の記事。要件の整理から運用まで、実践の手順をまとめる。',
  },
  {
    title: 'クラウド',
    slug: 'cloud',
    description: 'クラウドサービスの活用・設計・運用に関する記事。',
  },
  {
    title: 'AI関連',
    slug: 'ai',
    description: '生成AIやオンデバイスAIなど、AI関連の技術・活用に関する記事。',
  },
];

export const categories = [
  ...dataCategories.map((category) => ({
    title: category.label,
    slug: category.slug,
    description: `${category.label}のデータ分析結果を読み解く記事。`,
  })),
  ...referenceOnlyCategories,
];

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getCategorySlug(category: string, categorySlug?: string) {
  return categorySlug ?? categories.find((item) => item.title === category)?.slug ?? encodeURIComponent(category);
}
