#!/usr/bin/env node
/**
 * Builds the static blog snapshot consumed by the portfolio:
 *
 *   public/api/posts.json — latest posts from the PT and EN blog RSS feeds
 *
 * Runs at build time in CI (push + daily schedule) and locally via `npm run data`.
 * If a feed fails, the previous snapshot for that language is kept so the deploy
 * still succeeds.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = join(ROOT, 'public', 'api');
const OUT_FILE = join(OUT_DIR, 'posts.json');
const BLOG_BASE = (process.env.BLOG_BASE_URL || 'https://guilhermercarvalho.github.io/blog').replace(/\/$/, '');
const BASE_PATH = new URL(BLOG_BASE).pathname.replace(/\/$/, '');
const MAX_POSTS_PER_LANG = 4;

const FEEDS = [
  { lang: 'pt', url: `${BLOG_BASE}/index.xml`, prefix: `${BASE_PATH}/posts/` },
  { lang: 'en', url: `${BLOG_BASE}/en/index.xml`, prefix: `${BASE_PATH}/en/posts/` },
];

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decodeEntities(input) {
  let text = input;
  for (let pass = 0; pass < 4; pass += 1) {
    const next = text
      .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
      .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
      .replace(/&(amp|lt|gt|quot|apos|nbsp);/gi, (_, name) => ENTITIES[name.toLowerCase()]);
    if (next === text) break;
    text = next;
  }
  return text;
}

function extract(xml, tag) {
  const match = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`).exec(xml);
  if (!match) return '';
  return match[1].replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, '$1').trim();
}

function cleanText(value) {
  return decodeEntities(value)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseFeed(xml, feed) {
  const items = [];
  const itemRe = /<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/g;
  let match;
  let order = 0;

  while ((match = itemRe.exec(xml)) !== null) {
    const block = match[1];
    const link = cleanText(extract(block, 'link'));
    const title = cleanText(extract(block, 'title'));
    const summary = cleanText(extract(block, 'description'));
    const published = new Date(cleanText(extract(block, 'pubDate')));
    const currentOrder = order;
    order += 1;

    if (!link || !title || Number.isNaN(published.getTime())) continue;

    let url;
    try {
      url = new URL(link);
    } catch {
      continue;
    }

    if (!url.pathname.startsWith(feed.prefix)) continue;
    const slug = url.pathname.slice(feed.prefix.length).replace(/\/$/, '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) continue;

    items.push({
      lang: feed.lang,
      title,
      summary,
      url: link,
      date: published.toISOString().slice(0, 10),
      _time: published.getTime(),
      _order: currentOrder,
    });
  }

  items.sort((a, b) => b._time - a._time || a._order - b._order);

  return items.slice(0, MAX_POSTS_PER_LANG).map(({ _time, _order, ...post }) => post);
}

async function readExisting() {
  try {
    const payload = JSON.parse(await readFile(OUT_FILE, 'utf8'));
    return Array.isArray(payload.items) ? payload.items : [];
  } catch {
    return [];
  }
}

async function fetchFeed(feed) {
  const res = await fetch(feed.url, {
    headers: {
      Accept: 'application/rss+xml, application/xml, text/xml',
      'User-Agent': 'guilhermercarvalho-portfolio',
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const xml = await res.text();
  const items = parseFeed(xml, feed);
  if (!items.length) throw new Error('no posts found in feed');
  return items;
}

const existing = await readExisting();
const items = [];
let succeeded = 0;

for (const feed of FEEDS) {
  try {
    const fresh = await fetchFeed(feed);
    items.push(...fresh);
    succeeded += 1;
    console.log(`[blog] ${feed.lang}: ${fresh.length} post(s)`);
  } catch (error) {
    const previous = existing.filter((item) => item.lang === feed.lang);
    items.push(...previous);
    console.warn(`[blog] ${feed.lang} failed (${error.message}); keeping ${previous.length} previous post(s)`);
  }
}

if (succeeded === 0) {
  console.warn('[blog] all feeds failed; keeping existing snapshot');
  process.exit(0);
}

const ordered = ['pt', 'en'].flatMap((lang) =>
  items
    .filter((item) => item.lang === lang)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
);

await mkdir(OUT_DIR, { recursive: true });
await writeFile(
  OUT_FILE,
  `${JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      source: 'blog-rss',
      count: ordered.length,
      items: ordered,
    },
    null,
    2
  )}\n`
);
console.log(`[blog] wrote ${OUT_FILE}`);
