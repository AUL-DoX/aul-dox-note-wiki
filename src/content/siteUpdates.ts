// トップページ「最近の更新」の元データ。自サイト内（Data・Suite・Referenceなど）の更新だけを載せる。
// Reference（分析記事）は src/content/analysis/ の記事の date から自動で入るので、ここには書かない。
// Data・Suiteなど、記事以外の更新は、公開したら配列の先頭に1件足す。トップには新しい順に6件が出る。
//   type  : 'Data' | 'Suite' | 'Deep Research' | 'Tech Report'（'Reference' は自動）
//   date  : 公開日（YYYY-MM-DD）
//   href  : サイト内のURL（Dataの分類は /data/<タブ>/?group=<分類> で絞り込んだ状態にできる）

import { getAnalysisEntries, getAnalysisPath } from './analysis';

export interface SiteUpdate {
  type: 'Data' | 'Suite' | 'Reference' | 'Deep Research' | 'Tech Report';
  date: string;
  title: string;
  description: string;
  href: string;
}

export const siteUpdates: SiteUpdate[] = [
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第049表_介護医療院_経営主体別',
    description: '介護医療院の令和7年度決算を経営主体別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai049/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第048表_介護老人保健施設_経営主体別',
    description: '介護老人保健施設の令和7年度決算を経営主体別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai048/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第047表_介護老人福祉施設_経営主体別',
    description: '介護老人福祉施設の令和7年度決算を経営主体別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai047/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第046表_通所介護及び地域密着型通所介護_地域区分別',
    description: '通所介護及び地域密着型通所介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai046/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第045表_看護小規模多機能型居宅介護_地域区分別',
    description: '看護小規模多機能型居宅介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai045/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第044表_地域密着型介護老人福祉施設_地域区分別',
    description: '地域密着型介護老人福祉施設の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai044/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第043表_地域密着型特定施設入居者生活介護_地域区分別',
    description: '地域密着型特定施設入居者生活介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai043/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第042表_認知症対応型共同生活介護_地域区分別',
    description: '認知症対応型共同生活介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai042/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第041表_小規模多機能型居宅介護_地域区分別',
    description: '小規模多機能型居宅介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai041/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第040表_認知症対応型通所介護_地域区分別',
    description: '認知症対応型通所介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai040/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第039表_地域密着型通所介護_地域区分別',
    description: '地域密着型通所介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai039/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第038表_夜間対応型訪問介護_地域区分別',
    description: '夜間対応型訪問介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai038/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第037表_定期巡回・随時対応型訪問介護看護_地域区分別',
    description: '定期巡回・随時対応型訪問介護看護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai037/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第036表_居宅介護支援_地域区分別',
    description: '居宅介護支援の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai036/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第035表_福祉用具貸与_地域区分別',
    description: '福祉用具貸与の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai035/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第034表_特定施設入居者生活介護_地域区分別',
    description: '特定施設入居者生活介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai034/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第033表_短期入所生活介護_地域区分別',
    description: '短期入所生活介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai033/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第032表_通所リハビリテーション_地域区分別',
    description: '通所リハビリテーションの令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai032/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第031表_通所介護_地域区分別',
    description: '通所介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai031/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第030表_訪問リハビリテーション_地域区分別',
    description: '訪問リハビリテーションの令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai030/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第029表_訪問看護_地域区分別',
    description: '訪問看護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai029/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第028表_訪問入浴介護_地域区分別',
    description: '訪問入浴介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai028/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第027表_訪問介護_地域区分別',
    description: '訪問介護の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai027/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第026表_介護医療院_地域区分別',
    description: '介護医療院の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai026/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第025表_介護老人保健施設_地域区分別',
    description: '介護老人保健施設の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai025/',
  },
  {
    type: 'Data',
    date: '2026-12-20',
    title: '令和８年度介護事業経営実態調査　第024表_介護老人福祉施設_地域区分別',
    description: '介護老人福祉施設の令和7年度決算を地域区分別に比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai024/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第023表_通所介護及び地域密着型通所介護',
    description: '通所介護及び地域密着型通所介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai023/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第022表_看護小規模多機能型居宅介護',
    description: '看護小規模多機能型居宅介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai022/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第021表_地域密着型介護老人福祉施設',
    description: '地域密着型介護老人福祉施設の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai021/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第020表_地域密着型特定施設入居者生活介護',
    description: '地域密着型特定施設入居者生活介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai020/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第019表_認知症対応型共同生活介護',
    description: '認知症対応型共同生活介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai019/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第018表_小規模多機能型居宅介護',
    description: '小規模多機能型居宅介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai018/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第017表_認知症対応型通所介護',
    description: '認知症対応型通所介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai017/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第016表_地域密着型通所介護',
    description: '地域密着型通所介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai016/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第015表_夜間対応型訪問介護',
    description: '夜間対応型訪問介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai015/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第014表_定期巡回・随時対応型訪問介護看護',
    description: '定期巡回・随時対応型訪問介護看護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai014/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第013表_居宅介護支援',
    description: '居宅介護支援の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai013/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第012表_福祉用具貸与',
    description: '福祉用具貸与の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai012/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第011表_特定施設入居者生活介護',
    description: '特定施設入居者生活介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai011/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第010表_短期入所生活介護',
    description: '短期入所生活介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai010/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第009表_通所リハビリテーション',
    description: '通所リハビリテーションの令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai009/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第008表_通所介護',
    description: '通所介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai008/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第007表_訪問リハビリテーション',
    description: '訪問リハビリテーションの令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai007/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第006表_訪問看護',
    description: '訪問看護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai006/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第005表_訪問入浴介護',
    description: '訪問入浴介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai005/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第004表_訪問介護',
    description: '訪問介護の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai004/',
  },
  {
    type: 'Data',
    date: '2026-12-17',
    title: '令和８年度介護事業経営実態調査　第003表_介護医療院',
    description: '介護医療院の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai003/',
  },
  {
    type: 'Data',
    date: '2026-12-15',
    title: '令和８年度介護事業経営実態調査　第002表_介護老人保健施設',
    description: '介護老人保健施設の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai002/',
  },
  {
    type: 'Data',
    date: '2026-12-14',
    title: '令和８年度介護事業経営実態調査　第001表_介護老人福祉施設',
    description: '介護老人福祉施設の令和4〜7年度決算を比較したダッシュボードです。分析来歴証明書とPDFも確認できます。',
    href: '/data/keiei/r8-kaigo-keiei-jittai-dai001/',
  },
  {
    type: 'Tech Report',
    date: '2026-12-13',
    title: 'TR-2026-001 生成AIエージェントのSkill選択方式と指示構造',
    description: 'Claude CodeとCodexの比較検証から、分析監査Skillと5W1Hプロンプト分析の開発に至った記録です。',
    href: '/tec-report/2026-12/tr-2026-001/',
  },
  {
    type: 'Suite',
    date: '2026-12-04',
    title: 'AUL CareYomine Proの紹介ページ',
    description: 'LIFEのデータから会議や説明の文案をAIで下書きするPro版と、Basic版との違いを紹介します。',
    href: '/suite/202612/careyomine-pro/',
  },
  {
    type: 'Suite',
    date: '2026-12-04',
    title: 'AUL CareYomine Basicの紹介ページ',
    description: 'LIFEのデータをケアと経営の判断に活かす介護事業所向けダッシュボードを紹介します。',
    href: '/suite/202612/careyomine/',
  },
  {
    type: 'Suite',
    date: '2026-12-04',
    title: 'AI-ACP支援システムの紹介ページ',
    description: '日々の観察記録からACPの話し合いにつなげる支援ツールを紹介します。',
    href: '/suite/202612/ai-acp/',
  },
  {
    type: 'Data',
    date: '2026-10-31',
    title: '給付費等実態統計・月報（令和8年7月審査分）27表',
    description: '介護予防サービスを含む受給者数・費用額などの月報を、表ごとのダッシュボードで確認できます。',
    href: '/data/keiei/?group=kyufu-gappo',
  },
  {
    type: 'Suite',
    date: '2026-10-18',
    title: 'これまでに作ったツール33件の一覧',
    description: 'AUL DoXが開発したツールを、名前・機能・note解説記事へのリンクでまとめました。',
    href: '/suite/',
  },
  {
    type: 'Data',
    date: '2026-10-10',
    title: '給付費等実態統計（令和7年度・全国・月別）24表',
    description: '全国の給付費等を月別の時系列で確認できるダッシュボードです。',
    href: '/data/keiei/?group=kyufu-r7',
  },
  {
    type: 'Data',
    date: '2026-10-10',
    title: '給付費等実態統計（令和7年度・都道府県別）',
    description: '都道府県別の給付費等を表ごとに確認できます。第68表などを追加しました。',
    href: '/data/keiei/?group=kyufu-r7-pref',
  },
  {
    type: 'Data',
    date: '2026-10-03',
    title: '経営動向調査・経営状況（WAM 社会福祉法人の経営動向調査）',
    description: '社会福祉法人の経営動向調査のDI（2025年9月〜2026年9月）の推移を確認できます。',
    href: '/data/keiei/?group=survey',
  },
  {
    type: 'Data',
    date: '2026-09-21',
    title: '介護保険事業状況報告（令和6年度・都道府県別）',
    description: '都道府県別の介護保険事業状況報告を、表ごとのダッシュボードで確認できます。',
    href: '/data/keiei/?group=jigyo-r6-pref',
  },
];

const clip = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/[、。\s]+$/u, '')}…`);

// 手動の更新（上の配列）と、Reference の分析記事（自動）を合わせた全件。新しい順。
export async function getAllSiteUpdates(): Promise<SiteUpdate[]> {
  const articles: SiteUpdate[] = (await getAnalysisEntries()).map((entry) => ({
    type: 'Reference',
    date: entry.data.date.toISOString().slice(0, 10),
    title: entry.data.title,
    description: clip(entry.data.description, 90),
    href: getAnalysisPath(entry),
  }));
  return [...siteUpdates, ...articles].sort((a, b) => b.date.localeCompare(a.date));
}

// トップは1種別あたり最大3件（同じ日に大量に公開した種別だけで埋まらないようにする）。全件は /updates/。
export async function getLatestSiteUpdates(limit = 6, perType = 3) {
  const counts = new Map<string, number>();
  return (await getAllSiteUpdates())
    .filter((item) => {
      counts.set(item.type, (counts.get(item.type) ?? 0) + 1);
      return counts.get(item.type)! <= perType;
    })
    .slice(0, limit)
    .map((item) => ({ ...item, dateLabel: item.date.replaceAll('-', '.') }));
}
