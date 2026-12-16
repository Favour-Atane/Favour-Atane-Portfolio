// Shared helpers for reading the Medium feed.
export const get = async u => { const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 portfolio-sync' } }); if (!r.ok) throw new Error(u + ' ' + r.status); return r.text() };
const cdata = s => (s || '').replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
export const tag = (x, t) => cdata((x.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)) || [])[1]);
// Keeps text, headings, lists, links and images; drops Medium's tracking pixel and styling; no long dashes.
export const clean = h => h
  .replace(/<img[^>]*medium\.com\/_\/stat[^>]*>/g, '')
  .replace(/<(p|h3|h4|ul|ol|li|strong|em|blockquote|br|figure|figcaption|pre|code)\s[^>]*>/g, '<$1>')
  .replace(/<img[^>]*?src="([^"]+)"[^>]*?(?:alt="([^"]*)")?[^>]*>/g, (m, src, alt) => `<img src="${src}" alt="${alt || ''}" loading="lazy">`)
  .replace(/<a\s[^>]*?href="([^"]+)"[^>]*>/g, '<a href="$1" target="_blank" rel="noopener">')
  .replace(/ — /g, ', ').replace(/—/g, ', ').replace(/–/g, ' to ');
export const posts = async () => [...(await get('https://medium.com/feed/@favouratane')).matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, i]) => {
  const link = tag(i, 'link').split('?')[0];
  return { id: link.split('-').pop(), title: tag(i, 'title'), link, date: new Date(tag(i, 'pubDate')), html: tag(i, 'content:encoded') };
});
