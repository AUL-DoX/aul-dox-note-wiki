---
title: "介護福祉の人手不足を図表で読む｜現状・原因・他業界への流出・解消策"
description: "介護福祉業界の人手不足を、公的統計を中心に「現状」「5つの原因」「他業界への流出構造」「解消策」の順に図表で整理（2026年12月時点）。"
category: "kaigo"
tags:
  - 介護人材
  - 人手不足
  - 介護労働実態調査
  - 処遇改善
  - AULDoX
date: 2026-12-03
draft: false
---

<style>
.kr{
  color-scheme:light;
  --surface:#ffffff; --card:#f5f6f8; --line:#e3e5e8; --grid:#e8eaed;
  --text:#191919; --text2:#5f6368; --neutral:#b4b8bd;
  --s1:#257de0; --s2:#f47230; --s3:#00b894; --s1-soft:#e8f1fc; --s2-soft:#fdeee6;
  --warn:#8a5a00; --warn-bg:#fff6e0;
  font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",Meiryo,sans-serif;
  color:var(--text); background:var(--surface); line-height:1.85; font-size:16px;
  box-sizing:border-box; min-width:0;
}
.kr *{box-sizing:border-box}
.kr h1{font-size:1.65rem;line-height:1.4;margin:.2em 0 .4em}
.kr h2{font-size:1.3rem;line-height:1.45;margin:2.6em 0 .6em;padding:.1em 0 .35em;border-bottom:2px solid var(--s1)}
.kr h3{font-size:1.06rem;margin:1.8em 0 .4em}
.kr p{margin:.7em 0}
.kr .meta{color:var(--text2);font-size:.85rem}
.kr .lead{font-size:1.02rem}
.kr .toc{background:var(--card);border-radius:10px;padding:12px 16px;margin:18px 0;font-size:.92rem}
.kr .toc ol{margin:.3em 0;padding-left:1.4em}
.kr .toc a{color:var(--s1);text-decoration:none}
.kr .toc a:hover{text-decoration:underline}
/* KPI */
.kr .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:18px 0}
.kr .kpi{background:var(--card);border-radius:10px;padding:12px 14px}
.kr .kpi .n{font-size:1.9rem;font-weight:700;line-height:1.2;letter-spacing:-.01em}
.kr .kpi .n small{font-size:.9rem;font-weight:600;margin-left:2px}
.kr .kpi .t{font-size:.86rem;font-weight:600;margin-top:2px}
.kr .kpi .d{font-size:.78rem;color:var(--text2);line-height:1.5;margin-top:2px}
/* callout */
.kr .point{border-left:4px solid var(--s1);background:var(--s1-soft);padding:10px 14px;border-radius:0 8px 8px 0;margin:16px 0}
.kr .point b.h{display:block;font-size:.8rem;color:var(--s1);letter-spacing:.04em;margin-bottom:2px}
.kr .caution{border-left:4px solid #d28e05;background:var(--warn-bg);padding:10px 14px;border-radius:0 8px 8px 0;margin:16px 0;font-size:.92rem}
.kr .caution b.h{display:block;font-size:.8rem;color:var(--warn);margin-bottom:2px}
.kr ul.tight,.kr ol.tight{margin:.5em 0;padding-left:1.3em}
.kr ul.tight li,.kr ol.tight li{margin:.25em 0}
/* tables */
.kr .tw{overflow-x:auto;margin:14px 0;-webkit-overflow-scrolling:touch}
.kr table{border-collapse:collapse;width:100%;min-width:560px;font-size:.88rem;line-height:1.6}
.kr th,.kr td{border-bottom:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
.kr thead th{background:var(--card);font-weight:700;border-bottom:2px solid var(--line);white-space:nowrap}
.kr td.num,.kr th.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.kr tbody th{font-weight:600;background:transparent;white-space:nowrap}
.kr .src{font-size:.78rem;color:var(--text2);margin:.3em 0 1em}
.kr .tag{display:inline-block;font-size:.72rem;font-weight:700;padding:0 7px;border-radius:99px;background:var(--s1-soft);color:var(--s1);white-space:nowrap}
.kr .tag.o{background:var(--s2-soft);color:var(--s2)}
/* figure */
.kr figure{margin:18px 0;padding:14px 14px 10px;border:1px solid var(--line);border-radius:12px}
.kr figcaption.ft{font-weight:700;font-size:.95rem;line-height:1.5}
.kr figcaption.fs{font-size:.78rem;color:var(--text2);margin-top:6px;line-height:1.5}
.kr .legend{display:flex;flex-wrap:wrap;gap:4px 14px;margin:6px 0 4px;font-size:.8rem}
.kr .legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px}
.kr .legend i.s1{background:var(--s1)}.kr .legend i.s2{background:var(--s2)}.kr .legend i.gr{background:var(--neutral)}
.kr .legend i.dash{background:none;border-top:2px dashed var(--s2);height:0;width:16px;border-radius:0}
.kr .legend i.solid{background:none;border-top:2px solid var(--s1);height:0;width:16px;border-radius:0}
/* horizontal bars */
.kr .hb{margin:8px 0}
.kr .hb .row{display:grid;grid-template-columns:minmax(0,1fr);gap:2px;margin:9px 0}
.kr .hb .lab{font-size:.84rem;line-height:1.45}
.kr .hb .lab small{color:var(--text2);margin-left:6px}
.kr .hb .bar{display:flex;align-items:center;gap:8px}
.kr .hb .trk{flex:1;min-width:0}
.kr .hb .fill{height:18px;border-radius:0 4px 4px 0;min-width:2px}
.kr .hb .fill.s1{background:var(--s1)}.kr .hb .fill.s2{background:var(--s2)}.kr .hb .fill.gr{background:var(--neutral)}
.kr .hb .val{font-size:.86rem;font-weight:700;font-variant-numeric:tabular-nums;min-width:4.6em;text-align:left;white-space:nowrap}
@media (min-width:640px){
  .kr .hb .row{grid-template-columns:230px minmax(0,1fr);align-items:center;gap:12px}
}
.kr [data-tip]{cursor:default;outline-offset:2px}
/* column chart */
.kr .cols{display:flex;align-items:flex-end;gap:14px;height:210px;padding:22px 4px 0;border-bottom:1px solid var(--line);margin-top:6px}
.kr .cols .g{flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%;min-width:0}
.kr .cols .bars{display:flex;align-items:flex-end;gap:3px;height:100%;justify-content:center}
.kr .cols .b{flex:0 1 38px;border-radius:4px 4px 0 0;position:relative;min-width:12px}
.kr .cols .b.s1{background:var(--s1)}.kr .cols .b.s2{background:var(--s2)}
.kr .cols .b span{position:absolute;left:50%;top:-18px;transform:translateX(-50%);font-size:.74rem;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
.kr .cols .b.none{background:none;border:1px dashed var(--neutral);border-bottom:none;height:14px!important}
.kr .xl{display:flex;gap:14px;padding:6px 4px 0}
.kr .xl div{flex:1;text-align:center;font-size:.76rem;line-height:1.4;min-width:0}
/* stacked */
.kr .stack{display:flex;gap:2px;height:30px;margin:10px 0 6px}
.kr .stack div{border-radius:4px;min-width:3px}
.kr .stack .s1{background:var(--s1)}.kr .stack .s2{background:var(--s2)}.kr .stack .gr{background:var(--neutral)}
/* progress */
.kr .prog{height:16px;background:var(--grid);border-radius:99px;overflow:hidden;margin:8px 0 4px}
.kr .prog div{height:100%;background:var(--s1)}
/* loops */
.kr .loops{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin:14px 0}
.kr .loop{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--surface)}
.kr .loop h4{margin:0 0 6px;font-size:.98rem}
.kr .loop h4 span{display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:var(--s1);color:#fff;font-size:.8rem;margin-right:6px}
.kr .loop ol{margin:0;padding:0;list-style:none;font-size:.84rem;line-height:1.55}
.kr .loop li{position:relative;padding:5px 0 5px 0}
.kr .loop li+li::before{content:"↓";display:block;color:var(--text2);font-size:.8rem;line-height:1;margin:-1px 0 3px 6px}
.kr .loop li.end{font-weight:700;color:var(--s2)}
/* steps */
.kr .steps{counter-reset:s;display:grid;gap:10px;margin:14px 0;padding:0;list-style:none}
.kr .steps li{counter-increment:s;background:var(--card);border-radius:10px;padding:10px 14px 10px 52px;position:relative}
.kr .steps li::before{content:counter(s);position:absolute;left:14px;top:10px;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:var(--s1);color:#fff;font-weight:700}
.kr .steps b{display:block}
/* tooltip */
#kr-tip{position:fixed;z-index:50;pointer-events:none;background:#222;color:#fff;font:12px/1.5 system-ui,sans-serif;padding:6px 9px;border-radius:6px;max-width:260px;opacity:0;transition:opacity .08s}
#kr-tip.on{opacity:.96}
.kr svg text{font-family:inherit}
.kr .footnote{font-size:.82rem;color:var(--text2)}
.kr details{margin:8px 0}
.kr details summary{cursor:pointer;font-size:.82rem;color:var(--s1)}
</style>
<div class="kr" id="kr">
<p class="meta">2026年12月3日時点の公表資料にもとづく整理</p>
<p class="lead">介護の人手不足は、これまでの「辞める人が多い」問題から、<b>「新しく入ってくる人がいない」「事業所の経営が持たない」「利用者は増え続ける」が同時に進む</b>構造的な問題へ変わりました。この記事では、公的統計を中心に、現状から解消策までを図と表で順に整理します。</p>
<div class="kpis">
  <div class="kpi"><div class="n">212.6<small>万人</small></div><div class="t">介護職員数</div><div class="d">2024年10月。2023年に減少へ転じ、その後も横ばい</div></div>
  <div class="kpi"><div class="n">約59.6<small>万人</small></div><div class="t">2040年までに必要な増員</div><div class="d">必要数272.2万人との差（2024年比）</div></div>
  <div class="kpi"><div class="n">4.08<small>倍</small></div><div class="t">介護職の有効求人倍率</div><div class="d">2024年度。全職業は1.14倍</div></div>
  <div class="kpi"><div class="n">829<small>件</small></div><div class="t">介護事業者の倒産・休廃業</div><div class="d">2025年。倒産176件＋休廃業653件、ともに過去最多</div></div>
</div>
<nav class="toc" aria-label="目次">
  <b>目次</b>
  <ol>
    <li><a href="#s1">結論：5つのポイント</a></li>
    <li><a href="#s2">現状：増えない職員と、増え続ける必要数</a></li>
    <li><a href="#s3">「離職率は低いのに不足感が高い」のはなぜか</a></li>
    <li><a href="#s4">サービス・地域の偏りと、事業者の退出</a></li>
    <li><a href="#s5">人手不足を生む5つの構造的原因</a></li>
    <li><a href="#s6">なぜ他業界へ流出するのか</a></li>
    <li><a href="#s7">人手不足が固定化する「4つの悪循環」</a></li>
    <li><a href="#s8">解消策：国・事業所・人材プールの3層</a></li>
    <li><a href="#s9">まとめ：実行の優先順位</a></li>
    <li><a href="#s10">データの留意点と出典</a></li>
  </ol>
</nav>
<h2 id="s1">1. 結論：5つのポイント</h2>
<ol class="tight">
  <li><b>問題の中心は「入口」。</b>離職率（12.4％）は全産業の参考値（14.2％）より低いのに、事業所の65.8％が人手不足と感じています。新規採用が細っているためです。</li>
  <li><b>経営が持たない。</b>介護職員の月給は全産業平均より月8.2万円低く、施設サービスの48.2％が赤字です。賃上げの原資を自力で作れません。</li>
  <li><b>辞める理由は「同業内の転職」と「業界を去る」で違う。</b>前者は人間関係・運営への不満、後者は体力・収入・休暇の取りにくさが決め手です。</li>
  <li><b>採用に効くのは賃金、定着に効くのは休暇。</b>どちらか片方では悪循環は止まりません。</li>
  <li><b>打ち手は3つを同時に。</b>①報酬・制度（2026年6月に＋2.03％の期中改定）、②休暇改革・DX・タスクシフト、③外国人材・潜在介護福祉士など人材プールの多角化。</li>
</ol>
<h2 id="s2">2. 現状：増えない職員と、増え続ける必要数</h2>
<p>厚生労働省の推計では、介護職員は2026年度末に約240万人、2040年度末に約272万人が必要です。ところが実際の職員数は、2022年の215.4万人をピークに2023年に減少へ転じ、2024年も212.6万人で戻っていません。</p>
<figure aria-labelledby="f1t">
  <figcaption class="ft" id="f1t">図1　介護職員数の実績と、必要数の推計（万人）</figcaption>
  <div class="legend"><span><i class="solid"></i>実績（実人数）</span><span><i class="dash"></i>必要数（国の推計）</span></div>
  <div id="chart-line"></div>
  <figcaption class="fs">出典：厚生労働省「介護サービス施設・事業所調査」、「第9期介護保険事業計画に基づく介護職員の必要数」（2024年公表）。2022年を起点に必要数は直線で結んでいます。</figcaption>
</figure>
<div class="point"><b class="h">読み方</b>2024年の212.6万人から2040年度の必要数272.2万人まで、<b>約59.6万人の純増</b>が必要です。国の推計（2022年度比）では2026年度末まで年平均約6.3万人の増員が必要ですが、直近は減少から横ばいです。要介護（要支援）認定者数は2024年度に720万人（前年度比15万人増）まで増えています。民間推計では、現状のままだと2040年度に約61.6万人（必要数の23％）が不足するとされています。</div>
<h3>主な指標の一覧</h3>
<div class="tw"><table>
<thead><tr><th>指標</th><th class="num">最新値</th><th>比較・推移</th><th>出典（時点）</th></tr></thead>
<tbody>
<tr><th>介護職員数（実人数）</th><td class="num">212.6万人</td><td>2022年215.4万→2023年212.6万（減）→2024年横ばい</td><td>厚労省 施設・事業所調査（2024年10月）</td></tr>
<tr><th>将来の必要数</th><td class="num">240万人／272万人</td><td>2026年度末／2040年度末（2022年度比＋25万／＋57万）</td><td>厚労省 第9期計画（2024年公表）</td></tr>
<tr><th>有効求人倍率（介護関係職種）</th><td class="num">4.08倍</td><td>全職業1.14倍の約3.6倍。2026年2月は3.96倍</td><td>厚労省 職業安定業務統計</td></tr>
<tr><th>事業所の人手不足感</th><td class="num">65.8％</td><td>前年度65.2％から上昇。訪問介護員は82.9％</td><td>介護労働安定センター 令和7年度調査</td></tr>
<tr><th>採用率／離職率（2職種計）</th><td class="num">14.6％／12.4％</td><td>採用率−離職率の増減率は2.2％にとどまる</td><td>同上</td></tr>
<tr><th>倒産／休廃業・解散</th><td class="num">176件／653件</td><td>倒産は2年連続、休廃業は4年連続で過去最多</td><td>東京商工リサーチ（2025年）</td></tr>
</tbody></table></div>
<h2 id="s3">3. 「離職率は低いのに不足感が高い」のはなぜか</h2>
<p>介護職の離職率は10年間で4.3ポイント下がり、全産業の参考値より低い水準です。それでも不足感が強いのは、<b>辞める人より入ってくる人が少ない</b>からです。</p>
<figure aria-labelledby="f2t">
  <figcaption class="ft" id="f2t">図2　離職率の比較（％）</figcaption>
  <div id="chart-turnover" class="hb"></div>
  <figcaption class="fs">出典：介護労働安定センター「令和7年度介護労働実態調査」、厚労省「雇用動向調査」（令和6年・参考値）。調査方法が異なるため、単純な比較には注意が必要です。</figcaption>
</figure>
<figure aria-labelledby="f3t">
  <figcaption class="ft" id="f3t">図3　有効求人倍率：求人に対して求職者がどれだけ足りないか（倍）</figcaption>
  <div id="chart-ratio" class="hb"></div>
  <figcaption class="fs">出典：厚労省「職業安定業務統計」、同 介護給付費分科会資料。訪問介護員は2023年度の値で、一部の小分類で求職者数が実態より小さく算出される場合があるとの注記があります。</figcaption>
</figure>
<div class="point"><b class="h">ここがポイント</b>採用率14.6％に対し、29歳以下の離職率は17.3％と高く、若い世代が定着していません。また事業所別では離職率10％未満が54.3％と過半を占める一方、20％を超える事業所も約4分の1あるとされ、<b>平均の裏で人が抜け続ける事業所</b>が存在します。</div>
<h2 id="s4">4. サービス・地域の偏りと、事業者の退出</h2>
<p>人手不足は全国・全サービスで同じように起きているわけではありません。特に深刻なのが<b>訪問介護</b>です。</p>
<div class="tw"><table>
<thead><tr><th>切り口</th><th>内容</th><th>数字</th></tr></thead>
<tbody>
<tr><th>サービス類型</th><td>2019〜2023年度に、施設・入所系と多機能系は職員が増加。訪問系と通所系は減少</td><td>訪問介護員の不足感82.9％（全7職種で最悪）</td></tr>
<tr><th>在宅インフラ</th><td>訪問介護事業所がゼロの町村、残り1か所の自治体（一部報道・解説）</td><td>116町村／285自治体</td></tr>
<tr><th>地域（求人倍率）</th><td>都道府県で最大約3.7倍の開き（2026年2月）。2025年9月は東京6.97倍・愛知6.49倍・大阪5.19倍、秋田2.22倍・岩手2.28倍</td><td>2.14倍〜7.95倍</td></tr>
<tr><th>地域（離職率）</th><td>最高の沖縄県と最低の佐賀県で10ポイント超の差</td><td>21.2％〜9.3％</td></tr>
</tbody></table></div>
<h3>事業者の市場退出（2025年）</h3>
<div class="kpis">
  <div class="kpi"><div class="n">176<small>件</small></div><div class="t">倒産</div><div class="d">前年比＋2.3％、2019年の111件から約6割増</div></div>
  <div class="kpi"><div class="n">653<small>件</small></div><div class="t">休廃業・解散</div><div class="d">前年比＋6.6％、4年連続で過去最多</div></div>
  <div class="kpi"><div class="n">91<small>件</small></div><div class="t">うち訪問介護の倒産</div><div class="d">倒産の過半（約52％）。その約82％（75件）が売上不振</div></div>
</div>
<p class="src">出典：東京商工リサーチ（老人福祉・介護事業、2025年通年）。倒産と休廃業・解散を合わせて829事業者が1年間で姿を消しました。</p>
<h2 id="s5">5. 人手不足を生む5つの構造的原因</h2>
<div class="tw"><table>
<thead><tr><th>原因</th><th>何が起きているか</th><th>主な数字</th></tr></thead>
<tbody>
<tr><th>① 人口動態</th><td>2025→2040年に85歳以上が約300万人増える一方、生産年齢人口は約15％減少。地方は担い手の枯渇、都市部は他産業との人材争奪</td><td>生産年齢人口に占める介護職員：島根6.3％、3％未満の地域も</td></tr>
<tr><th>② 公定価格と赤字</th><td>介護報酬は原則3年ごとの改定で、物価・賃金の上昇を価格に転嫁できない。他産業並みの賃上げができない</td><td>賃金差月8.2万円／赤字は全体38.3％、施設48.2％</td></tr>
<tr><th>③ 心身の負荷</th><td>腰痛、カスタマーハラスメント、メンタル不調、家族介護との両立不安</td><td>業務上疾病の71.6％が災害性腰痛／初動手順を整備している事業所は約4割</td></tr>
<tr><th>④ マネジメント不全</th><td>管理職志向が低く、教育を受けないまま昇格したリーダーが疲弊。指示の曖昧さやパワハラが人間関係の離職を生む</td><td>離職理由1位「人間関係」27.3％、2位「理念・運営への不満」21.0％</td></tr>
<tr><th>⑤ 紹介会社への依存</th><td>人員配置基準を下回ると報酬減算のため、高額な有料職業紹介に頼らざるを得ない。賃上げ原資が流出する</td><td>1件平均59.7万円／業界全体で年230億円超との推計</td></tr>
</tbody></table></div>
<h3>② 賃金格差と赤字の実態</h3>
<figure aria-labelledby="f4t">
  <figcaption class="ft" id="f4t">図4　月額給与の比較（万円・賞与込み）</figcaption>
  <div id="chart-wage" class="hb"></div>
  <figcaption class="fs">出典：厚労省「令和7年賃金構造基本統計調査」に基づく集計。差額8.2万円は年換算で約98.4万円。他産業では2026年度も5％前後の賃上げが続く見通し（民間シンクタンク試算）です。</figcaption>
</figure>
<figure aria-labelledby="f5t">
  <figcaption class="ft" id="f5t">図5　赤字事業所の割合（％・令和7年度決算）</figcaption>
  <div id="chart-deficit" class="hb"></div>
  <figcaption class="fs">出典：厚労省 第45回介護事業経営調査委員会（2026年11月16日）に示された「令和8年度介護事業経営実態調査の結果（案）」に関する報道・解説。税引前、物価高騰対策関連補助金を除く。<b>結果は案の段階です。</b></figcaption>
</figure>
<figure aria-labelledby="f5bt">
  <figcaption class="ft" id="f5bt">図6　「コスト増の罠」：収入より費用の伸びが大きい（前年度比・％）</figcaption>
  <div id="chart-cost" class="hb"></div>
  <figcaption class="fs">出典：同上（結果案）。</figcaption>
</figure>
<div class="caution"><b class="h">訪問介護の「収支差率11.3％」の見方</b>平均は高く見えますが、中央値は7.4％です。移動効率の良い大規模事業所が平均を押し上げており、小規模事業所では32.2％が赤字、2024年度の基本報酬引き下げが直撃して倒産が急増しています。</div>
<h3>③ 心身の負荷</h3>
<div class="tw"><table>
<thead><tr><th>項目</th><th class="num">数字</th><th>出典・補足</th></tr></thead>
<tbody>
<tr><th>災害性腰痛の割合（業務上疾病）</th><td class="num">71.6％</td><td>2025年・労働局等の公式統計（新型コロナ除く）</td></tr>
<tr><th>カスハラ：身体的／精神的攻撃の経験</th><td class="num">52.5％／59.6％</td><td>日本介護福祉士会関連の調査</td></tr>
<tr><th>働く上での不安がある</th><td class="num">月給制74.1％／時給制61.2％</td><td>NCCU 2026年版調査。最多は「自分の身体・体力・体調」</td></tr>
<tr><th>仕事のストレスでメンタル不調を経験</th><td class="num">月給制44.9％／時給制28.9％</td><td>同上</td></tr>
<tr><th>今後5年に家族介護の可能性があり、今の職場では続けにくいと回答</th><td class="num">50.2％のうち39.8％</td><td>令和7年度介護労働実態調査</td></tr>
<tr><th>有給休暇を取れない最多の理由は「人手不足」</th><td class="num">月給制65.2％／時給制53.4％</td><td>NCCU調査</td></tr>
</tbody></table></div>
<h2 id="s6">6. なぜ他業界へ流出するのか</h2>
<p>対策を誤らないために大切なのは、<b>「介護の中で職場を変える人」と「介護業界を離れる人」では辞める理由が違う</b>と知ることです。</p>
<div class="tw"><table>
<thead><tr><th>比較軸</th><th>同業転職（介護→介護）</th><th>他業界へ流出（介護→非介護）</th></tr></thead>
<tbody>
<tr><th>最上位の理由</th><td><span class="tag">公的調査</span> ①職場の人間関係27.3％　②理念・運営への不満21.0％</td><td><span class="tag o">民間調査</span> ①体調・体力面の不安　②収入アップ　③労働時間への不満<br><span class="tag">公的調査</span> 休暇取得・柔軟な働き方・処遇・健康面</td></tr>
<tr><th>仕事への実感</th><td>働きがいは高く維持（訪問介護員68.3％、介護職員56.8％が肯定）</td><td>継続層に比べ「休暇の取得」「利用者との関係」「社会的評価」の実感が大きく低下（図7）</td></tr>
<tr><th>転職後・復帰意向</th><td>人間関係や通勤の良さを重視して別の事業所へ再定着</td><td>約9割が「転職してよかった」（民間調査）。一方、31.6％は介護職で働いてもよいと回答</td></tr>
<tr><th>示唆</th><td>職場固有の不満は<b>同業内の移動</b>にとどまる</td><td>体力・賃金・休暇という<b>業界全体の限界</b>に直面すると業界外へ流出する</td></tr>
</tbody></table></div>
<p class="src">出典：介護労働安定センター「令和7年度介護労働実態調査」「令和7年度特別調査（2026年6月公表・有効回答2,759人）」、ビズヒッツ調査（民間）。パーソル総合研究所の調査（2019年）では、介護職の離職者の55％が介護業界にとどまっていません。</p>
<figure aria-labelledby="f7t">
  <figcaption class="ft" id="f7t">図7　業界外へ出た人は、介護の何に「実感が低かった」か（介護のみ経験者との差・ポイント）</figcaption>
  <div id="chart-gap" class="hb"></div>
  <figcaption class="fs">出典：介護労働安定センター 令和7年度特別調査。実感D.I.（肯定％−否定％）で、「介護のみ経験者」と「介護から非介護へ転職した者」を比べた差。長いほど、転職者の実感が低いことを表します。</figcaption>
</figure>
<figure aria-labelledby="f8t">
  <figcaption class="ft" id="f8t">図8　「働きやすさ」と「働きがい」の実感D.I.：施設系が全体を押し下げている</figcaption>
  <div class="legend"><span><i class="s1"></i>働きやすさ</span><span><i class="s2"></i>働きがい</span></div>
  <div id="chart-di"></div>
  <figcaption class="fs">出典：介護労働安定センター 令和7年度特別調査。D.I.＝肯定的回答％−否定的回答％。他産業の「働きがい」は、元資料の数値に重複の疑いがあるため掲載していません。</figcaption>
</figure>
<div class="point"><b class="h">読み取れること</b>介護職は「仕事が嫌い」で辞めるのではなく、<b>夜勤・シフト・身体介助の負荷が集中する施設系で、「休めない・身体がもたない・賃金が見合わない」</b>ことによりやりがいが削られ、業界外へ押し出されています。<br>なお、介護職に限った「転職先の産業別割合」の公的統計は確認されていません。全業種の民間調査では、異業種転職の越境先上位は「メーカー」「流通・小売・サービス」です。</div>
<h3>潜在介護福祉士という「戻れる層」</h3>
<ul class="tight">
  <li>介護福祉士の登録者は約194万人（2023年9月）。そのうち介護・福祉以外で働く、または離職中の「潜在介護福祉士」は約12万人と推計されています（定義により幅あり）。</li>
  <li>介護から非介護へ転職した人のうち31.6％が「介護職で働いてもよい」と回答し、潜在介護福祉士でも約4割に復職意向があります。</li>
</ul>
<h2 id="s7">7. 人手不足が固定化する「4つの悪循環」</h2>
<p>施策を重ねても解消しにくいのは、原因が単独ではなく、<b>互いを強め合うループ</b>になっているためです。</p>
<div class="loops">
  <div class="loop"><h4><span>1</span>現場疲弊・離職ループ</h4><ol>
    <li>人手不足で休暇が取れず、夜勤・移乗・入浴介助の負荷が高い</li>
    <li>腰痛やメンタル不調が蓄積</li>
    <li>若年層を中心に他業界へ流出</li>
    <li class="end">残った職員の負荷がさらに上がる</li></ol></div>
  <div class="loop"><h4><span>2</span>経営圧迫・採用難ループ</h4><ol>
    <li>公定価格のため物価高を転嫁できず赤字</li>
    <li>他産業に賃上げで追随できず、月8.2万円の格差が固定</li>
    <li>応募が集まらず、高額な有料紹介に依存</li>
    <li class="end">利益と賃上げ原資が減り、倒産・休廃業へ</li></ol></div>
  <div class="loop"><h4><span>3</span>管理不全・敬遠ループ</h4><ol>
    <li>管理職志向が低く、訓練不足のままリーダーに</li>
    <li>多忙で言動が硬化し、指示も曖昧に</li>
    <li>人間関係を理由とした離職が増える</li>
    <li class="end">業界イメージが悪化し、採用がさらに難しくなる</li></ol></div>
  <div class="loop"><h4><span>4</span>社会保障財政のジレンマ</h4><ol>
    <li>介護費は保険料50％・公費50％で賄われる</li>
    <li>40〜64歳の第2号保険料は制度創設時の約3倍</li>
    <li>報酬を大きく上げると現役世代の負担が限界に</li>
    <li class="end">給付を抑えると処遇改善が止まり、人材流出が進む</li></ol></div>
</div>
<h3>採用に効くものと、定着に効くものは別</h3>
<figure aria-labelledby="f9t">
  <figcaption class="ft" id="f9t">図9　事業所が「効果があった」と答えた方策（％）</figcaption>
  <div class="legend"><span><i class="s1"></i>採用（入口）</span><span><i class="s2"></i>定着（出口）</span></div>
  <div id="chart-asym" class="hb"></div>
  <figcaption class="fs">出典：介護労働安定センター 令和7年度調査（採用・定着の方策）、令和5年度調査（離職率が低下した理由）。調査年度が異なる項目を並べています。</figcaption>
</figure>
<div class="point"><b class="h">実務上の結論</b>「賃上げだけ」では、休めず人間関係が荒れた職場に人は残りません。「職場環境の改善だけ」では、賃金格差が大きいと応募が来ません。<b>入口（賃金・採用）と出口（休暇・負担軽減・人間関係）の両方を同時に動かす</b>ことが条件です。</div>
<h2 id="s8">8. 解消策：国・事業所・人材プールの3層</h2>
<div class="tw"><table>
<thead><tr><th>層</th><th>断ち切る悪循環</th><th>中核となる対処</th><th>期待効果と制約</th></tr></thead>
<tbody>
<tr><th>国・自治体<br>（制度・財政）</th><td>経営圧迫／財政ジレンマ</td><td>2026年6月の期中改定（＋2.03％）の確実な賃金への還元、2027年度改定での物価・賃金への機動対応、有料紹介の規制・透明化、カスハラ対策の徹底</td><td>賃上げ原資の確保と流出抑制。保険料・公費負担とのバランスのため、給付の効率化・協働化とセットが必須</td></tr>
<tr><th>事業所<br>（経営・現場）</th><td>現場疲弊／管理不全</td><td>休暇改革×リファラル採用×体験型スポットワーク、タイムスタディ起点のDX・AI・ノーリフティングケア、介護助手へのタスクシフト、管理職育成</td><td>離職・残業・紹介手数料の削減。機器導入だけでは半数弱が時短を実感できず、業務フローの再設計と伴走支援が成否を分ける</td></tr>
<tr><th>人材プール<br>の多角化</th><td>入口の枯渇</td><td>特定技能外国人材の受入れ拡大、潜在介護福祉士（約12万人）の復職支援、他産業のやりがい志向層の獲得</td><td>外国人材が必要純増の約3分の1を補う規模に。訪問介護での受入れには要件の壁がある</td></tr>
</tbody></table></div>
<h3>8-1　国・自治体：期中改定と2027年度改定の焦点</h3>
<ul class="tight">
  <li><b>2026年6月1日の期中改定（＋2.03％）</b>：介護職員で月額最大1.9万円程度の賃上げを見込み、基本給や毎月の手当でのベースアップを基本としました。対象は事務員・調理員などにも拡大し、居宅介護支援（2.1％）、訪問看護（1.8％）、訪問リハビリにも初めて処遇改善加算を設けました。</li>
  <li><b>初動の効果</b>：厚労省の検証調査（9,219事業所）の報道によると、2026年7月の平均給与は35万9,710円で前年同月比＋4.9％（＋1万6,710円）です。</li>
  <li><b>2027年度通常改定（2027年6月1日施行見込み）で議論中の論点</b>
    <ol class="tight">
      <li>3年固定サイクルの見直し（経営維持は3年、賃上げ・物価対応は毎年度またはスライド制）</li>
      <li>処遇改善加算の要件簡素化と、基本報酬の引き上げによる赤字事業所の安定化</li>
      <li>生産性向上推進体制加算の在宅系への拡大、見守り機器の導入要件の緩和、生成AI活用の要件化</li>
      <li>質を担保したうえでの夜間・特定施設の人員配置基準の柔軟化とアウトカム評価</li>
    </ol></li>
  <li><b>採用市場の規制</b>：2025年1月に就職お祝い金の規制と2年間の転職勧奨禁止が強化され、2025年4月から手数料率・違約金・返戻金制度の明示と公開が義務化されました。</li>
  <li><b>カスハラ対策</b>：2026年10月施行の改正労働施策総合推進法で全事業者に義務化されました。初動対応を整備済みの介護事業所は約4割にとどまります。</li>
</ul>
<h3>8-2　事業所：「採用×定着」を一体で動かす</h3>
<p>介護職員の就職経路の1位は「友人・知人の紹介」（33.8％）です。職員が今の職場に満足していなければ知人を誘わないため、<b>定着策と採用策は表裏一体</b>です。</p>
<div class="point"><b class="h">事例：SOMPOケア</b>勤続5年ごとに通常の休日とは別枠で5連休を付与する「特別連続休暇制度」などを整え、5連休の取得率は8割弱、離職率は11％台。2026年7月からは、面接の前に「2時間ショート介護体験」や体験型スポットワークを入口にする採用へ切り替え、ミスマッチと紹介手数料の削減を図っています。</div>
<p><b>DX・AIは「入れること」が目的ではありません。</b>施設系でICTは広く普及しています（介護ソフト82.8％、見守りセンサー70.1％、タブレット等52.2％）が、残業など勤務時間の短縮を実感している事業所は50.1％にとどまります（令和6年度調査）。成功事例に共通するのは、機器導入の前にタイムスタディで業務を可視化し、業務フローを作り直して、生まれた時間と収益を職員の休暇・賃金に還元している点です。</p>
<div class="tw"><table>
<thead><tr><th>類型・事例</th><th>取り組み</th><th>確認された成果</th></tr></thead>
<tbody>
<tr><th>施設系：特養もくせい<br>（北養会）</th><td>既存のシートセンサーを身体状況の把握に再活用。タイムスタディで日中・夜勤を見直し、チャットと休暇取得を促進</td><td>夜勤の効率化、休暇取得の促進、稼働率の改善</td></tr>
<tr><th>居宅介護支援：トライドマネジメント</th><td>ケアプランデータ連携システムの導入。事務員がケアマネ業務の一部を代行</td><td>担当件数の増加と職員の平均年収アップを両立</td></tr>
<tr><th>施設系：白寿会サンシティ北条・養生園グリーンTAOKA</th><td>排泄検知センサー、天井走行リフトによる「抱えない介護」の徹底</td><td>腰痛・身体負担の軽減、離職の防止</td></tr>
<tr><th>施設系：聖隷福祉事業団 奄美佳南園</th><td>清掃・配膳・ベッドメイクなどを切り分け、障害者雇用で介護助手的業務へ</td><td>介護職員の間接業務を削減し、成果を処遇に反映</td></tr>
<tr><th>訪問介護：福祉の里 尾張営業所</th><td>記録システムの導入と科学的介護の推進</td><td>残業削減、訪問件数の増加、利益率の改善</td></tr>
</tbody></table></div>
<p class="src">出典：厚労省 令和7年度「介護職員の働きやすい職場環境づくり内閣総理大臣表彰・厚生労働大臣表彰優良賞」受賞事業所等。業界記事で紹介される記録AI・見守りAIの効果（記録時間40〜85％削減など）は、公的な全国統計がなく、小規模事業所での再現性は未確認です。</p>
<p class="footnote">在宅系の遅れも課題です。業務改善の委員会設置率は居住・入所系で75.0％ですが、訪問系は30.7％、通所系は35.4％にとどまります。</p>
<h3>8-3　人材プールの多角化</h3>
<h4 style="margin:1.2em 0 .2em;font-size:.98rem">① 外国人材（特定技能1号・介護）</h4>
<figure aria-labelledby="f10t">
  <figcaption class="ft" id="f10t">図10　特定技能1号（介護）の在留者数（人）</figcaption>
  <div id="chart-tokutei"></div>
  <figcaption class="fs">出典：出入国在留管理庁の統計。時点の間隔は一定ではありません（2024年12月→2025年12月は12か月、以降は3か月ごと）。2025年の1年間で約2.4万人増え、必要な年間純増約6.3万人の約3分の1にあたります。</figcaption>
</figure>
<p><b>受入れ上限の消化状況</b>（5か年の受入れ見込数12万6,900人に対し、2026年6月末で約63.0％）</p>
<div class="prog" role="img" aria-label="受入れ上限の63.0％を消化"><div style="width:63%"></div></div>
<p class="footnote">2027年度後半にも上限を超える見通しで、上限を14万6,900人へ引き上げる案が検討されています（育成就労枠を3万3,800人→1万3,800人に調整）。外国籍の職員を受け入れている介護事業所は18.6％で、約8割は未受入れです。</p>
<figure aria-labelledby="f11t">
  <figcaption class="ft" id="f11t">図11　訪問介護に従事予定の特定技能外国人（適合確認書の発行：累計964人・2026年2月末）</figcaption>
  <div class="stack" id="stack-visit" role="img" aria-label="建物内居室769人、一般住宅のみ66人、その他129人"></div>
  <div class="legend"><span><i class="s1"></i>サ高住・住宅型有料老人ホーム等の建物内居室　769人（約8割）</span><span><i class="s2"></i>地域の一般住宅のみ　66人（約6.8％）</span><span><i class="gr"></i>上記以外　129人（差し引き算出）</span></div>
  <figcaption class="fs">出典：2025年4月21日の解禁後、約10か月の実績（300機関・441事業所）。「上記以外」は964人から2区分を引いた算出値で、元資料の記載ではありません。</figcaption>
</figure>
<div class="point"><b class="h">壁と突破口</b>最大の障壁は「原則1年以上の介護事業所での実務経験」と、同行訪問・緊急連絡体制などの遵守事項です。単独の小規模な訪問事業所には、1年間実務を積ませる場がありません。<b>地域の施設系と訪問系の法人が組み、施設で1年の基礎実務と日本語研修を終えた人を訪問介護へ送り出す「共同育成ルート」</b>が有効です。</div>
<h4 style="margin:1.2em 0 .2em;font-size:.98rem">② 潜在介護福祉士・元介護職</h4>
<ul class="tight">
  <li>復職意向は、非介護へ転職した層の31.6％（未経験の非介護層18.2％より13.4ポイント高い）、潜在介護福祉士では約4割です。</li>
  <li>厚労省の「再就職準備金貸付事業」（最大40万円。2年間の介護職勤務で返還免除）やブランク解消研修の周知が課題です。</li>
  <li>いきなりフルタイムを求めず、体験型スポットワーク、短時間正社員、夜勤なしシフトで復職のハードルを下げます。</li>
</ul>
<h4 style="margin:1.2em 0 .2em;font-size:.98rem">③ 他産業からのキャリアチェンジ層</h4>
<p>介護職員の中途採用のうち、前職が「介護・福祉・医療関係以外」の人は40.3％（訪問介護員は36.1％）で最大の区分です。他産業で「介護職で働いてもよい」と答えた層は、働きたくない層に比べて次の志向が強く出ています。</p>
<figure aria-labelledby="f12t">
  <figcaption class="ft" id="f12t">図12　介護職に前向きな他産業の人の志向（「働きたくない層」との差・ポイント）</figcaption>
  <div id="chart-pref" class="hb"></div>
  <figcaption class="fs">出典：介護労働安定センター 令和7年度特別調査。</figcaption>
</figure>
<p>つまり「未経験歓迎・誰でもできる」という訴求より、<b>専門職としてのキャリアラダー、マネジメントへの登用の道筋、介護の社会的価値の見える化</b>が、将来のリーダー候補に届きます。</p>
<h2 id="s9">9. まとめ：実行の優先順位</h2>
<p>最優先の原則は、<b>「賃金（入口）」「働きやすさ・休暇（出口）」「DX・タスクシフトによる生産性」の3つを分けず、1つのパッケージとして同時に実行する</b>ことです。事業者がすぐ着手できる手順は次の4段階です。</p>
<ol class="steps">
  <li><b>法令・報酬対応の土台固め</b>2026年6月の処遇改善加算を、透明なベースアップとして還元し賃金表を明確にする。2026年10月に義務化されたカスハラの初動対応マニュアルを整える。</li>
  <li><b>業務の可視化と負荷削減</b>タイムスタディで間接業務を棚卸しし、見守りセンサー・記録DX・ノーリフティングケアを入れる。介護助手（障害者・シニア雇用を含む）へ業務を切り分ける。</li>
  <li><b>休暇改革と紹介会社からの脱却</b>生まれた余力を、有給・連続休暇の代替要員づくりに充てる。満足度を高めたうえで、リファラルと短時間体験・スポットワークを軸に採用コストを下げる。</li>
  <li><b>地域連携による人材プールの拡張</b>単独で確保しにくい中小事業所ほど、地域の法人と協働する。特定技能外国人材（施設→訪問の共同育成）、潜在介護福祉士、やりがい志向の他産業層を計画的に受け入れる。</li>
</ol>
<p>政策側には、2027年度の通常改定で、物価・他産業の賃金に機動的に対応できる報酬の仕組みと、在宅系を含む生産性向上の支援、小規模事業所の協働化の促進が求められます。</p>
<h2 id="s10">10. データの留意点と出典</h2>
<div class="caution"><b class="h">読むときの注意</b>
<ul class="tight" style="margin:.2em 0">
  <li>収支や赤字割合は、<b>令和8年度介護事業経営実態調査の「結果（案）」</b>に関する報道・解説にもとづきます。確定値ではありません。</li>
  <li>離職率の比較は、介護労働安定センターの調査（2職種計）と厚労省「雇用動向調査」で調査方法が異なります。</li>
  <li>訪問介護員の有効求人倍率（14.14倍）は2023年度の値で、一部の小分類で求職者数が実態より小さく算出される場合があるとの注記があります。</li>
  <li>介護職に限った「他業界の転職先の産業別割合」の公的統計はありません。転職理由の順位は民間調査（ビズヒッツ）を含みます。</li>
  <li>2026年に公表された調査・報道の数字を含み、今後の訂正・確定で変わる可能性があります。</li>
</ul></div>
<details>
  <summary>出典一覧</summary>
  <ul class="tight footnote">
    <li>厚生労働省「介護サービス施設・事業所調査」（2024年10月時点）</li>
    <li>厚生労働省「第9期介護保険事業計画に基づく介護職員の必要数」（2024年公表）</li>
    <li>公益財団法人介護労働安定センター「令和7年度介護労働実態調査」（2026年7月公表）、同「令和7年度特別調査」（2026年6月公表）</li>
    <li>厚生労働省「職業安定業務統計」「雇用動向調査」「令和7年賃金構造基本統計調査」</li>
    <li>厚生労働省 第45回介護事業経営調査委員会（2026年11月16日）「令和8年度介護事業経営実態調査の結果（案）」</li>
    <li>東京商工リサーチ 介護事業者の倒産・休廃業集計（2025年）</li>
    <li>出入国在留管理庁 特定技能在留外国人数の統計</li>
    <li>日本介護クラフトユニオン（NCCU）2026年版就業意識実態調査、パーソル総合研究所、日本総合研究所（厚労省老健事業報告書・2025年4月）、ビズヒッツ調査ほか</li>
  </ul>
</details>
</div>
<div id="kr-tip" role="tooltip"></div>
<script>
(function(){
  var tip=document.getElementById('kr-tip');
  function showTip(el){
    tip.textContent=el.getAttribute('data-tip');
    var r=el.getBoundingClientRect();
    tip.classList.add('on');
    var w=tip.offsetWidth,h=tip.offsetHeight;
    var x=Math.min(Math.max(8,r.left+r.width/2-w/2),window.innerWidth-w-8);
    var y=r.top-h-8; if(y<8) y=r.bottom+8;
    tip.style.left=x+'px'; tip.style.top=y+'px';
  }
  function hideTip(){tip.classList.remove('on')}
  document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('[data-tip]');if(t)showTip(t)});
  document.addEventListener('pointerout',function(e){if(e.target.closest&&e.target.closest('[data-tip]'))hideTip()});
  document.addEventListener('focusin',function(e){var t=e.target.closest&&e.target.closest('[data-tip]');if(t)showTip(t)});
  document.addEventListener('focusout',hideTip);
  window.addEventListener('scroll',hideTip,{passive:true});
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  /* 横棒グラフ */
  function hbar(id,rows,max){
    var el=document.getElementById(id); if(!el)return;
    el.innerHTML=rows.map(function(r){
      var w=Math.max(0.5,r.v/max*100);
      return '<div class="row"><div class="lab">'+esc(r.l)+(r.sub?'<small>'+esc(r.sub)+'</small>':'')+'</div>'+
        '<div class="bar" tabindex="0" data-tip="'+esc(r.tip||(r.l+'：'+r.d))+'"><div class="trk"><div class="fill '+(r.c||'s1')+'" style="width:'+w+'%"></div></div><div class="val">'+esc(r.d)+'</div></div></div>';
    }).join('');
  }
  hbar('chart-turnover',[
    {l:'29歳以下',v:17.3,d:'17.3％',tip:'介護職（2職種計）29歳以下の離職率 17.3％'},
    {l:'全産業（参考・常用労働者計）',v:14.2,d:'14.2％',c:'gr',tip:'厚労省 雇用動向調査（令和6年）14.2％'},
    {l:'介護職 2職種計',v:12.4,d:'12.4％',tip:'訪問介護員＋介護職員の離職率 12.4％（10年で4.3ポイント低下）'},
    {l:'30代',v:12.4,d:'12.4％'},
    {l:'40代',v:11.3,d:'11.3％'}
  ],20);
  hbar('chart-ratio',[
    {l:'訪問介護員',sub:'2023年度',v:14.14,d:'14.14倍',c:'s2',tip:'訪問介護員の有効求人倍率 14.14倍（2023年度）'},
    {l:'介護関係職種',sub:'2024年度',v:4.08,d:'4.08倍',tip:'介護関係職種の有効求人倍率 4.08倍（全職業の約3.6倍）'},
    {l:'全職業',sub:'2024年度',v:1.14,d:'1.14倍',c:'gr'}
  ],16);
  hbar('chart-wage',[
    {l:'全産業平均（役職者を除く）',v:39.6,d:'39.6万円',c:'gr'},
    {l:'介護職員の平均',v:31.4,d:'31.4万円',tip:'介護職員31.4万円。全産業との差は月額8.2万円（年約98.4万円）'}
  ],45);
  hbar('chart-deficit',[
    {l:'特別養護老人ホーム',v:49.1,d:'49.1％'},
    {l:'施設サービス（全体）',v:48.2,d:'48.2％'},
    {l:'介護老人保健施設',v:48.2,d:'48.2％'},
    {l:'通所介護',v:45.7,d:'45.7％'},
    {l:'全サービス平均（全事業所）',v:38.3,d:'38.3％',c:'gr'},
    {l:'訪問介護（小規模事業所）',v:32.2,d:'32.2％',tip:'訪問介護の小規模事業所で32.2％が赤字（収支差率は平均11.3％・中央値7.4％）'}
  ],60);
  hbar('chart-cost',[
    {l:'人件費以外の費用',v:3.2,d:'＋3.2％',c:'s2'},
    {l:'費用（全体）',v:1.8,d:'＋1.8％',c:'s2'},
    {l:'収入',v:1.5,d:'＋1.5％'}
  ],4);
  hbar('chart-gap',[
    {l:'休暇の取得',v:15.4,d:'▲15.4'},
    {l:'利用者との関係性',v:13.6,d:'▲13.6'},
    {l:'社会的な評価',v:11.5,d:'▲11.5'},
    {l:'自分の都合に応じた働き方',v:9.6,d:'▲9.6'},
    {l:'働きがい',v:9.2,d:'▲9.2'},
    {l:'職場の人間関係',v:8.6,d:'▲8.6'}
  ],18);
  hbar('chart-asym',[
    {l:'職場の人間関係がよくなった（離職率が低下した理由）',v:63.6,d:'63.6％',c:'s2'},
    {l:'休暇を取りやすく・勤務日時を変えやすい職場づくり（定着の効果）',v:57.9,d:'57.9％',c:'s2'},
    {l:'賃金水準の向上（採用の効果）',v:38.4,d:'38.4％',c:'s1'}
  ],75);
  hbar('chart-pref',[
    {l:'管理職・リーダーとして大きな判断や責任をとる仕事がしたい',v:26.2,d:'＋26.2'},
    {l:'金銭的報酬より、仕事のやりがいが重要',v:25.6,d:'＋25.6'},
    {l:'いつまでも現場で専門性を発揮したい',v:21.0,d:'＋21.0'},
    {l:'顧客の役に立つ仕事がしたい',v:16.1,d:'＋16.1'}
  ],30);
  /* 折れ線（図1） */
  function drawLine(){
    var el=document.getElementById('chart-line'); if(!el)return;
    var W=Math.max(300,el.clientWidth||600),H=W<500?290:310,L=34,R=W<500?44:70,T=22,B=34;
    var x=function(v){return L+(v-2020)/20*(W-L-R)};
    var y=function(v){return T+(280-v)/80*(H-T-B)};
    var s='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" style="display:block;max-width:100%" role="img" aria-label="介護職員数の実績は2022年の215.4万人から2024年に212.6万人へ。必要数は2026年に240万人、2040年に272.2万人。">';
    [200,220,240,260,280].forEach(function(g){
      s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(g)+'" y2="'+y(g)+'" stroke="var(--grid)" stroke-width="1"/>';
      s+='<text x="'+(L-6)+'" y="'+(y(g)+4)+'" text-anchor="end" font-size="11" fill="var(--text2)">'+g+'</text>';
    });
    [2020,2024,2028,2032,2036,2040].forEach(function(t){
      s+='<text x="'+x(t)+'" y="'+(H-12)+'" text-anchor="middle" font-size="11" fill="var(--text2)">'+t+'</text>';
    });
    /* 不足幅 */
    s+='<line x1="'+x(2024)+'" x2="'+x(2040)+'" y1="'+y(212.6)+'" y2="'+y(212.6)+'" stroke="var(--neutral)" stroke-width="1.5" stroke-dasharray="2 4"/>';
    s+='<line x1="'+x(2040)+'" x2="'+x(2040)+'" y1="'+(y(272.2)+4)+'" y2="'+(y(212.6)-4)+'" stroke="var(--text2)" stroke-width="1.5"/>';
    s+='<path d="M'+(x(2040)-4)+' '+(y(272.2)+9)+' L'+x(2040)+' '+(y(272.2)+3)+' L'+(x(2040)+4)+' '+(y(272.2)+9)+'" fill="none" stroke="var(--text2)" stroke-width="1.5"/>';
    s+='<path d="M'+(x(2040)-4)+' '+(y(212.6)-9)+' L'+x(2040)+' '+(y(212.6)-3)+' L'+(x(2040)+4)+' '+(y(212.6)-9)+'" fill="none" stroke="var(--text2)" stroke-width="1.5"/>';
    s+='<text x="'+(x(2040)-10)+'" y="'+(y(242)+4)+'" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">不足 約59.6万人</text>';
    /* 必要数 */
    var req=[[2022,215.4],[2026,240],[2040,272.2]];
    s+='<polyline fill="none" stroke="var(--s2)" stroke-width="2" stroke-dasharray="6 4" stroke-linejoin="round" points="'+req.map(function(p){return x(p[0])+','+y(p[1])}).join(' ')+'"/>';
    /* 実績 */
    var act=[[2020,211.9],[2021,214.9],[2022,215.4],[2023,212.6],[2024,212.6]];
    s+='<polyline fill="none" stroke="var(--s1)" stroke-width="2" stroke-linejoin="round" points="'+act.map(function(p){return x(p[0])+','+y(p[1])}).join(' ')+'"/>';
    act.forEach(function(p){
      s+='<circle cx="'+x(p[0])+'" cy="'+y(p[1])+'" r="4.5" fill="var(--s1)" stroke="var(--surface)" stroke-width="2" tabindex="0" data-tip="'+p[0]+'年　実績 '+p[1]+'万人"/>';
    });
    [[2026,240,'2026年度末 必要数 約240万人'],[2040,272.2,'2040年度末 必要数 約272万人（2,722,313人）']].forEach(function(p){
      s+='<circle cx="'+x(p[0])+'" cy="'+y(p[1])+'" r="4.5" fill="var(--s2)" stroke="var(--surface)" stroke-width="2" tabindex="0" data-tip="'+p[2]+'"/>';
    });
    /* ラベル */
    s+='<text x="'+x(2020)+'" y="'+(y(211.9)+20)+'" font-size="11.5" font-weight="700" fill="var(--text)">211.9</text>';
    s+='<text x="'+x(2022)+'" y="'+(y(215.4)-12)+'" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">215.4</text>';
    s+='<text x="'+x(2024)+'" y="'+(y(212.6)+20)+'" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">212.6</text>';
    s+='<text x="'+(x(2026)-8)+'" y="'+(y(240)-6)+'" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">240</text>';
    s+='<text x="'+(x(2040)+8)+'" y="'+(y(272.2)+4)+'" font-size="11.5" font-weight="700" fill="var(--text)">272.2</text>';
    s+='</svg>';
    el.innerHTML=s;
  }
  drawLine();
  var _w=document.getElementById('chart-line').clientWidth;
  window.addEventListener('resize',function(){var n=document.getElementById('chart-line').clientWidth;if(n!==_w){_w=n;drawLine()}});
  /* 縦棒グループ（図8） */
  (function(){
    var el=document.getElementById('chart-di'); if(!el)return;
    var cats=[
      {n:'他産業',a:38.4,b:null},
      {n:'介護全体',a:23.2,b:21.1},
      {n:'訪問系',a:50.0,b:51.0},
      {n:'通所系',a:35.4,b:34.1},
      {n:'施設系',a:12.5,b:9.4}
    ];
    var max=60;
    var bars='<div class="cols">'+cats.map(function(c){
      function bar(v,cls,name){
        if(v==null) return '<div class="b none" tabindex="0" data-tip="'+c.n+'の'+name+'は未掲載（元資料の数値に要確認箇所あり）"></div>';
        return '<div class="b '+cls+'" style="height:'+(v/max*100)+'%" tabindex="0" data-tip="'+c.n+'　'+name+' D.I. '+v+'"><span>'+v+'</span></div>';
      }
      return '<div class="g"><div class="bars">'+bar(c.a,'s1','働きやすさ')+bar(c.b,'s2','働きがい')+'</div></div>';
    }).join('')+'</div><div class="xl">'+cats.map(function(c){return '<div>'+c.n+'</div>'}).join('')+'</div>';
    el.innerHTML=bars;
  })();
  /* 縦棒（図10） */
  (function(){
    var el=document.getElementById('chart-tokutei'); if(!el)return;
    var d=[['2024年12月末',44367],['2025年12月末',67871],['2026年3月末',74745],['2026年6月末',79884]];
    var max=90000;
    el.innerHTML='<div class="cols">'+d.map(function(r){
      return '<div class="g"><div class="bars"><div class="b s1" style="height:'+(r[1]/max*100)+'%;flex-basis:60px" tabindex="0" data-tip="'+r[0]+'　'+r[1].toLocaleString('ja-JP')+'人"><span>'+r[1].toLocaleString('ja-JP')+'</span></div></div></div>';
    }).join('')+'</div><div class="xl">'+d.map(function(r){return '<div>'+r[0]+'</div>'}).join('')+'</div>';
  })();
  /* 積み上げ（図11） */
  (function(){
    var el=document.getElementById('stack-visit'); if(!el)return;
    var p=[[769,'s1','建物内居室 769人'],[66,'s2','一般住宅のみ 66人'],[129,'gr','上記以外 129人（算出）']];
    el.innerHTML=p.map(function(r){return '<div class="'+r[1]+'" style="flex:'+r[0]+' 1 0" tabindex="0" data-tip="'+r[2]+'"></div>'}).join('');
  })();
})();
</script>
