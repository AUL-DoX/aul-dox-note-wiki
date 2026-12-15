// AUL DoX Tech Report の一覧。レポートを増やすときは、
// src/pages/tec-report/<YYYY-MM>/<slug>.astro を作り、ここに1件足す。年月の子カテゴリは month から自動で作られる。
export interface TecReport {
  month: string; // YYYY-MM
  slug: string;
  number: string;
  version: string;
  date: string; // 発行日 YYYY-MM-DD
  title: string;
  description: string;
  keywords: string[];
}

export const tecReports: TecReport[] = [
  {
    month: '2026-12',
    slug: 'tr-2026-001',
    number: 'TR-2026-001',
    version: 'Ver.1.0',
    date: '2026-12-13',
    title: '生成AIエージェントにおけるSkillの選択方式と人間の指示構造が分析品質に与える影響',
    description: 'Claude CodeとCodexの比較検証から、5W1Hプロンプト分析の開発に至るまでの技術研究レポート。',
    keywords: ['AIエージェント', 'Agent Skills', 'ABテスト', '5W1H', 'HITL', 'Claude Code', 'Codex', '分析監査', '介護'],
  },
];

export const getTecReportPath = (report: TecReport) => `/tec-report/${report.month}/${report.slug}/`;

export const getTecReportMonths = () => [...new Set(tecReports.map((report) => report.month))].sort().reverse();

export const formatTecMonth = (month: string) => `${month.slice(0, 4)}年${Number(month.slice(5))}月`;
