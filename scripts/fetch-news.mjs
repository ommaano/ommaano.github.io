// Reads the RSS/Atom feeds in data/feeds.json and writes the newest headlines to data/news.json.
// Runs once a day on GitHub Actions. No packages needed (Node 20+).
// Only titles, source names, dates and links are kept: every headline links to the original article.
import {readFile, writeFile} from 'node:fs/promises';

const FEEDS = process.env.FEEDS_FILE || new URL('../data/feeds.json', import.meta.url);
const OUT = process.env.NEWS_FILE || new URL('../data/news.json', import.meta.url);
const PER_TOPIC = 8, MAX_AGE_DAYS = 21;

const ENT = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' '};
const decode = s => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m)
  .replace(/\s+/g, ' ').trim();
const tag = (xml, name) => { const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i')); return m ? decode(m[1]) : ''; };

export function parseFeed(xml) {
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  return blocks.map(b => {
    let link = tag(b, 'link');
    if (!link) { const m = b.match(/<link[^>]*href="([^"]+)"[^>]*\/?>/i); link = m ? m[1] : ''; }
    const date = tag(b, 'pubDate') || tag(b, 'published') || tag(b, 'updated') || tag(b, 'dc:date');
    return {title: tag(b, 'title'), link: link.trim(), date: date ? new Date(date) : null};
  }).filter(i => i.title && /^https:\/\//.test(i.link) && i.date && !isNaN(i.date));
}

async function get(url) {
  const r = await fetch(url, {headers: {'User-Agent': 'Mozilla/5.0 (compatible; ommaano-portfolio-news/1.0; +https://ommaano.github.io)', Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml'}, signal: AbortSignal.timeout(20000)});
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
}

export async function build(feeds, fetchText = get, now = new Date()) {
  const cache = new Map(), once = u => { if (!cache.has(u)) cache.set(u, fetchText(u)); return cache.get(u); };
  const cutoff = now - MAX_AGE_DAYS * 864e5, seen = new Set(), items = [], report = [];
  for (const f of feeds) {
    try {
      const re = f.match ? new RegExp(f.match, 'i') : null;
      const got = parseFeed(await once(f.url)).filter(i => i.date >= cutoff && (!re || re.test(i.title)));
      for (const i of got) { const k = i.link.split('?')[0]; if (seen.has(k)) continue; seen.add(k);
        items.push({topic: f.topic, source: f.name, title: i.title, link: i.link, date: i.date.toISOString()}); }
      report.push(`ok   ${f.name} (${f.topic}): ${got.length}`);
    } catch (e) { report.push(`FAIL ${f.name} (${f.topic}): ${e.message}`); }
  }
  items.sort((a, b) => b.date.localeCompare(a.date));
  const kept = [];
  for (const t of [...new Set(feeds.map(f => f.topic))]) kept.push(...items.filter(i => i.topic === t).slice(0, PER_TOPIC));
  kept.sort((a, b) => b.date.localeCompare(a.date));
  return {items: kept, report};
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const {feeds} = JSON.parse(await readFile(FEEDS, 'utf8'));
  const {items, report} = await build(feeds);
  console.log(report.join('\n'));
  if (!items.length) { console.log('No headlines fetched: keeping the previous news.json'); process.exit(0); }
  await writeFile(OUT, JSON.stringify({updated: new Date().toISOString(), sources: report, items}, null, 1) + '\n');
  console.log(`Wrote ${items.length} headlines`);
}
