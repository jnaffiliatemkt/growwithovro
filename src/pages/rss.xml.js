import { articles } from '../data/articles';

export function GET() {
  const items = articles.map((a) => {
    const link = `https://growwithovro.vercel.app/blog/${a.slug}/`;
    const date = new Date(`${a.dateISO}T00:00:00+06:00`).toUTCString();
    return `<item><title><![CDATA[${a.title}]]></title><link>${link}</link><guid>${link}</guid><description><![CDATA[${a.description}]]></description><category><![CDATA[${a.category}]]></category><pubDate>${date}</pubDate></item>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Grow with Ovro</title><link>https://growwithovro.vercel.app/</link><description>ফ্রিতে অনলাইনে ইনকাম টিপস ও টেক ট্রিকস</description><language>bn</language>${items.join('')}</channel></rss>`;
  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
