#!/usr/bin/env node
/**
 * Downloads the artworks listed in src/data/sources.json from Wikimedia Commons,
 * normalises them with sharp and writes:
 *   - src/assets/art/<slug>.jpg      (max 1920px wide; plates & photos in grayscale)
 *   - src/data/credits.json          (licence + source page for every image)
 *
 * Usage:  npm run fetch:images            (skips images already on disk)
 *         npm run fetch:images -- --force (re-downloads everything)
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCES = path.join(root, 'src/data/sources.json');
const OUT_DIR = path.join(root, 'src/assets/art');
const CREDITS = path.join(root, 'src/data/credits.json');
const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'dore-exhibition-site/1.0 (static portfolio build; node-fetch)';
const MAX_W = 1920; // a standard Wikimedia thumbnail step
const OK_LICENSES = ['public domain', 'cc0', 'no restrictions', 'pd'];
const force = process.argv.includes('--force');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const exists = (p) => access(p).then(() => true, () => false);
const stripHtml = (s = '') => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

async function get(url, as = 'json', tries = 8) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return as === 'json' ? res.json() : Buffer.from(await res.arrayBuffer());
    if (res.status === 429 || res.status >= 500) {
      const wait = Number(res.headers.get('retry-after')) || 10 * (i + 1);
      console.warn(`  ${res.status} – retrying in ${wait}s`);
      await sleep(Math.min(wait, 900) * 1000);
      continue;
    }
    throw new Error(`${res.status} ${res.statusText} for ${url}`);
  }
  throw new Error(`Gave up on ${url}`);
}

async function imageInfo(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 40) {
    const params = new URLSearchParams({
      action: 'query', format: 'json', formatversion: '2',
      titles: titles.slice(i, i + 40).join('|'),
      prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: String(MAX_W),
      iiextmetadatafilter: 'LicenseShortName|Artist|ImageDescription|DateTimeOriginal|ObjectName',
    });
    const data = await get(`${API}?${params}`);
    const norm = Object.fromEntries((data.query.normalized ?? []).map((n) => [n.to, n.from]));
    for (const page of data.query.pages) {
      const key = norm[page.title] ?? page.title;
      if (page.missing || !page.imageinfo) throw new Error(`Missing on Commons: ${key}`);
      out[key] = page.imageinfo[0];
    }
    await sleep(1000);
  }
  return out;
}

const sources = JSON.parse(await readFile(SOURCES, 'utf8'));
delete sources._comment;
await mkdir(OUT_DIR, { recursive: true });

const entries = Object.entries(sources);
const info = await imageInfo(entries.map(([, s]) => s.file));
const credits = {};

for (const [slug, { file, kind }] of entries) {
  const ii = info[file];
  const meta = ii.extmetadata ?? {};
  const license = stripHtml(meta.LicenseShortName?.value);
  if (!OK_LICENSES.some((l) => license.toLowerCase().includes(l))) {
    console.warn(`! ${slug}: licence is "${license}" – check before publishing`);
  }
  credits[slug] = {
    file: file.replace(/^File:/, ''),
    page: ii.descriptionurl,
    license,
    artist: stripHtml(meta.Artist?.value) || 'Gustave Doré',
    description: stripHtml(meta.ImageDescription?.value).slice(0, 300),
  };

  const dest = path.join(OUT_DIR, `${slug}.jpg`);
  if (!force && (await exists(dest))) {
    console.log(`= ${slug} (cached)`);
    continue;
  }
  const src = ii.width > MAX_W && ii.thumburl ? ii.thumburl : ii.url;
  console.log(`↓ ${slug}  ${ii.width}×${ii.height}  ${license}`);
  const buf = await get(src, 'buffer');
  let img = sharp(buf).rotate().resize({ width: MAX_W, withoutEnlargement: true });
  if (kind !== 'painting') img = img.grayscale().normalise({ lower: 0.5, upper: 99.5 });
  await img.jpeg({ quality: 86, mozjpeg: true }).toFile(dest);
  await sleep(4000);
}

await writeFile(CREDITS, JSON.stringify(credits, null, 2) + '\n');
console.log(`\nWrote ${Object.keys(credits).length} credits → src/data/credits.json`);
