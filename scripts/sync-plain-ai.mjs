// Adds new Plain AI articles from Medium to the site. Run: node scripts/sync-plain-ai.mjs
// Days 1 to 6 are written into the site. Every Medium post published after Day 6 becomes the next day,
// in date order, and is saved in src/data/plain-ai-new.json so it stays even after it leaves the feed.
// To keep a post out of the series, add its Medium ID (the code at the end of its link) to SKIP.
import { readFileSync, writeFileSync } from 'node:fs';
import { get, tag, clean, posts } from './medium.mjs';

const FILE = new URL('../src/data/plain-ai-new.json', import.meta.url);
const LAST_WRITTEN_DAY = 6;
const AFTER = new Date('2026-12-14T12:58:43Z'); // Day 6 went out on Medium at this time
const SKIP = [];

const saved = JSON.parse(readFileSync(FILE, 'utf8'));
const norm = s => s.toLowerCase().replace(/^plain ai day \d+:\s*/, '').replace(/[^a-z0-9]+/g, ' ').trim();

let ss = ''; try { ss = await get('https://thebutterflygirlie.substack.com/feed') } catch (e) { console.warn('Substack feed not reached') }
const subs = [...ss.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, i]) => ({ t: norm(tag(i, 'title')), link: tag(i, 'link') }));

const items = (await posts()).filter(x => x.date > AFTER && !SKIP.includes(x.id) && !saved.some(s => s.id === x.id))
  .sort((a, b) => a.date - b.date);

for (const x of items) {
  const day = LAST_WRITTEN_DAY + saved.length + 1;
  const words = x.html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const sub = subs.find(s => s.t === norm(x.title));
  saved.push({ day, id: x.id, title: x.title.replace(/^Plain AI Day \d+:\s*/i, '').replace(/ — /g, ', '), date: x.date.toISOString().slice(0, 10),
    medium: x.link, substack: sub ? sub.link.split('?')[0] : '', min: Math.max(1, Math.ceil(words / 220)), html: clean(x.html) });
  console.log(`Added Day ${day}: ${x.title}`);
}
// Fill in Substack links that were missing when the article was first added.
for (const d of saved) if (!d.substack) {
  const sub = subs.find(s => s.t === norm(d.title));
  if (sub) { d.substack = sub.link.split('?')[0]; console.log(`Added Substack link for Day ${d.day}`); }
}
writeFileSync(FILE, JSON.stringify(saved, null, 1) + '\n');
if (!items.length) console.log('No new articles.');
