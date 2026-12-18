// Reads the YouTube channel feed when the site is built, so new uploads appear without editing the site.
// No API key needed. If the feed can't be reached, it returns [] and the pages fall back to what is written in them.
export const CHANNEL_ID = 'UCprAPv3ldpQef8f8QbkPBig'; // youtube.com/@Favourthedatagirlie
// Videos that already have their own Plain AI episode page on this site.
export const EPISODES = { '_m4DlZB_y7A': 3 };
// Any upload with "Plain AI Day N" in its title counts as that day's video, so new episodes link up on their own.
export const dayOf = v => EPISODES[v.id] || +((v.title.match(/plain\s*ai\W*day\s*(\d+)/i) || [])[1] || 0);
// Day number -> newest video for that day.
export async function episodeVideos() {
  const map = {};
  for (const v of await getVideos()) { const d = dayOf(v); if (d && !map[d]) map[d] = v; }
  return map;
}
// Videos to keep off the site.
export const HIDE = ['N-8tjz1jAHU']; // 2022 Women Techsters video

let cache;
export async function getVideos() {
  if (cache) return cache;
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, { signal: AbortSignal.timeout(10000) });
    if (!r.ok) throw new Error(String(r.status));
    const xml = await r.text();
    const un = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    cache = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
      const id = e.match(/<yt:videoId>(.*?)</)[1];
      const link = (e.match(/<link rel="alternate" href="(.*?)"/) || [])[1] || '';
      return { id, title: un(e.match(/<title>(.*?)</)[1]), date: e.match(/<published>(.*?)</)[1].slice(0, 10), short: link.includes('/shorts/') };
    }).filter(v => !HIDE.includes(v.id));
  } catch (e) {
    console.warn('[youtube] feed not reached, using the written content instead:', e.message);
    cache = [];
  }
  return cache;
}

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const fmt = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function videoCard(v) {
  return `<button type="button" class="cd pc vc ytc" data-yt="${v.id}" data-short="${v.short ? 1 : ''}" aria-label="Play ${esc(v.title)}"><div class="vt${v.short ? '' : ' wide'}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"><span class="play" aria-hidden="true"></span></div><div class="bd"><small class="mute">${fmt(v.date)}${v.short ? ' · Short' : ''}</small><h3>${esc(v.title)}</h3></div></button>`;
}
