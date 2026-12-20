// /blog/ に並べる note の記事（題名・日付・リンクだけ。抜粋は載せない）。
// 取り込みはビルド時。note の新着は、次にサイトを公開するまで反映されない。
// 取得できないときは空の配列を返し、ビルドは止めない。
const NOTE_PROFILE = 'https://note.com/chic_wren6567';

export interface NotePost {
  title: string;
  href: string;
  date: string;
}

const decode = (text: string) =>
  text
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();

const tagText = (xml: string, tag: string) => decode((xml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? '').trim());

// 日本時間の日付（YYYY-MM-DD）
const toDate = (value: string) => new Date(new Date(value).getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

export async function getNotePosts(): Promise<NotePost[]> {
  try {
    const response = await fetch(`${NOTE_PROFILE}/rss`, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const xml = await response.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => ({ title: tagText(item, 'title'), href: tagText(item, 'link'), date: toDate(tagText(item, 'pubDate')) }))
      .filter((post) => post.title && post.href.startsWith(`${NOTE_PROFILE}/`));
  } catch (error) {
    console.warn(`note のRSSを取得できませんでした: ${error}`);
    return [];
  }
}
