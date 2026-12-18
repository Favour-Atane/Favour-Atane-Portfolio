// Plain AI days added after Day 6 (filled by scripts/sync-plain-ai.mjs).
import NEW from '../data/plain-ai-new.json';
export { NEW };
const COLOURS = ['#B9CDB0', '#F2A48F', '#A9D3EE', '#CFC3EC', '#F4D58D'];
export const colour = day => COLOURS[(day - 1) % COLOURS.length];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Read list rows for the new days, added after Day 6.
export const listRows = () => NEW.map(d => `<a class="ar" href="/plain-ai/day-${d.day}/"><span class="dn" style="background:${colour(d.day)}">Day ${d.day}</span><span><b>${esc(d.title)}</b><small>${d.min} min read</small></span><span class="go">Read</span></a>`).join('');
export const addRows = html => NEW.length ? html.replace(/(<div id="paList">[\s\S]*?<\/a>)(<\/div>)/, (m, a, b) => a + listRows() + b) : html;

// Gives a written day page a link to the next day when one exists.
export const addNext = (html, day) => {
  const next = NEW.find(d => d.day === day + 1);
  return next ? html.replace(/<span><\/span><\/div><\/div><\/section>\s*$/, `<a class="btn sm" href="/plain-ai/day-${next.day}/">Day ${next.day}</a></div></div></section>`) : html;
};

// Adds the Read/Watch switch and the video player to a day page that has a video on the channel.
export const addWatch = (html, day, v) => {
  if (!v || html.includes('data-k="watch"')) return html;
  return html
    .replace(/<p class="l">(\d+) min read<\/p>/, `<p class="l">$1 min read, or watch the video</p>
<div class="sw epsw" role="tablist" aria-label="Read or watch"><button type="button" role="tab" data-v="read">Read</button><button type="button" role="tab" data-v="watch">Watch</button></div>`)
    .replace('<div class="epn">', `<div class="pv" data-k="watch" hidden><div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}" title="Plain AI Day ${day} video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div><p class="mute" style="font-size:14px;margin-top:8px">Or <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">watch on YouTube</a>.</p></div>
<div class="epn">`);
};
