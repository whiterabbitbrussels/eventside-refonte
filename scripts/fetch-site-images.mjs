#!/usr/bin/env node
/**
 * Aspire les images du site actuel et les branche dans la maquette.
 *
 *   npm run fetch:images                 # https://eventside.be
 *   npm run fetch:images -- https://…    # autre origine (préprod, miroir local)
 *
 * Pourquoi un script et pas un simple téléchargement : l'environnement où la
 * maquette a été développée n'a pas accès à eventside.be (politique réseau).
 * Ce script tourne là où l'accès existe — votre machine — et fait le travail :
 *
 *   1. parcourt le site (accueil + liens internes, profondeur 2)
 *   2. relève toutes les images : <img src>, srcset, og:image, background-image
 *   3. télécharge dans public/assets/site/
 *   4. rapproche chaque image d'un spectacle / d'une salle par son nom de
 *      fichier, et écrit src/data/site-images.json
 *
 * L'application lit ce manifeste au build : les visuels téléchargés remplacent
 * automatiquement les images distantes, sans toucher au code.
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'assets', 'site');
const MANIFEST = path.join(ROOT, 'src', 'data', 'site-images.json');
const PUBLIC_PREFIX = 'assets/site';

const ORIGIN = (process.argv[2] || 'https://eventside.be').replace(/\/$/, '');
const MAX_PAGES = Number(process.env.MAX_PAGES || 40);
const MAX_DEPTH = Number(process.env.MAX_DEPTH || 2);
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36';

/* ---------- petites aides ------------------------------------------------ */

const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const STOP = new Set(['le', 'la', 'les', 'a', 'de', 'du', 'des', 'is', 'this', 'the', 'scaled', 'copie', 'copy', 'web', 'def', 'final']);
const tokens = (s) => norm(s).split(' ').filter((t) => t.length > 2 && !STOP.has(t));

async function get(url, asBuffer = false) {
  const res = await fetch(url, { headers: { 'user-agent': UA, referer: ORIGIN + '/' }, redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return asBuffer ? Buffer.from(await res.arrayBuffer()) : res.text();
}

/* ---------- 1. parcours du site ----------------------------------------- */

function absolute(href, base) {
  try {
    const u = new URL(href, base);
    u.hash = '';
    return u.href;
  } catch {
    return null;
  }
}

const IMG_EXT = /\.(jpe?g|png|webp|avif|gif)(\?|$)/i;
const SKIP = /(favicon|sprite|icon-|logo-?white|placeholder|1x1|spinner|loader)/i;

function harvest(html, pageUrl) {
  const images = new Set();
  const links = new Set();

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    const src = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
    if (src) images.add(absolute(src, pageUrl));
    const srcset = tag.match(/\bsrcset\s*=\s*["']([^"']+)["']/i)?.[1];
    if (srcset) {
      // on ne garde que la plus grande variante décrite par le srcset
      const best = srcset
        .split(',')
        .map((part) => part.trim().split(/\s+/))
        .map(([u, w]) => ({ u, w: parseInt(w, 10) || 0 }))
        .sort((a, b) => b.w - a.w)[0];
      if (best?.u) images.add(absolute(best.u, pageUrl));
    }
  }
  for (const m of html.matchAll(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/gi))
    images.add(absolute(m[1], pageUrl));
  for (const m of html.matchAll(/background-image\s*:\s*url\((['"]?)([^'")]+)\1\)/gi))
    images.add(absolute(m[2], pageUrl));
  for (const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)) {
    const href = absolute(m[1], pageUrl);
    if (href?.startsWith(ORIGIN) && !IMG_EXT.test(href) && !/\.(pdf|zip|docx?)$/i.test(href)) links.add(href);
  }

  return {
    images: [...images].filter((u) => u && IMG_EXT.test(u) && !SKIP.test(u)),
    links: [...links],
  };
}

async function crawl() {
  const seen = new Set([ORIGIN + '/']);
  const queue = [{ url: ORIGIN + '/', depth: 0 }];
  const images = new Map(); // url -> pages où elle apparaît
  let visited = 0;

  while (queue.length && visited < MAX_PAGES) {
    const { url, depth } = queue.shift();
    let html;
    try {
      html = await get(url);
    } catch (err) {
      console.warn(`  ✗ ${url} — ${err.message}`);
      continue;
    }
    visited += 1;
    const { images: imgs, links } = harvest(html, url);
    imgs.forEach((i) => images.set(i, [...(images.get(i) || []), url]));
    console.log(`  · ${url} → ${imgs.length} image(s)`);
    if (depth < MAX_DEPTH) {
      for (const l of links) {
        if (!seen.has(l) && seen.size < MAX_PAGES * 3) {
          seen.add(l);
          queue.push({ url: l, depth: depth + 1 });
        }
      }
    }
  }
  return images;
}

/* ---------- 2. téléchargement ------------------------------------------- */

async function download(images) {
  await mkdir(OUT_DIR, { recursive: true });
  const files = [];
  for (const [url, pages] of images) {
    const name = decodeURIComponent(new URL(url).pathname.split('/').pop());
    const dest = path.join(OUT_DIR, name);
    try {
      const buf = await get(url, true);
      if (buf.length < 3000) {
        console.log(`  – ${name} ignorée (${buf.length} o, probablement une icône)`);
        continue;
      }
      await writeFile(dest, buf);
      files.push({ file: `${PUBLIC_PREFIX}/${name}`, name, bytes: buf.length, from: url, pages });
      console.log(`  ✓ ${name} (${Math.round(buf.length / 1024)} ko)`);
    } catch (err) {
      console.warn(`  ✗ ${name} — ${err.message}`);
    }
  }
  return files;
}

/* ---------- 3. rapprochement avec le contenu ----------------------------- */

async function readEntities() {
  // on lit les slugs/titres dans src/data/site.js sans l'importer (module ESM
  // avec du JSX alentour : une lecture textuelle est plus robuste ici)
  const src = await readFile(path.join(ROOT, 'src', 'data', 'site.js'), 'utf8');
  const shows = [...src.matchAll(/slug:\s*'([^']+)',\s*\n\s*title:\s*'([^']+)'/g)].map(([, slug, title]) => ({ slug, title }));
  const venues = [...src.matchAll(/slug:\s*'([^']+)',\s*\n\s*name:\s*"?'?([^'"\n]+?)"?'?,\s*\n\s*city:/g)].map(
    ([, slug, name]) => ({ slug, name }),
  );
  return { shows, venues };
}

function scoreMatch(fileName, label) {
  const f = new Set(tokens(fileName));
  const l = tokens(label);
  if (!l.length) return 0;
  const hits = l.filter((t) => f.has(t)).length;
  return hits / l.length;
}

function assign(files, entities) {
  const byShow = {};
  const byVenue = {};
  const orphans = [];

  for (const f of files) {
    const base = f.name.replace(/\.[a-z0-9]+$/i, '').replace(/-\d+x\d+$/, '');
    let best = { score: 0.5, kind: null, slug: null }; // seuil : au moins la moitié des mots du titre
    for (const s of entities.shows) {
      const score = scoreMatch(base, s.title);
      if (score > best.score) best = { score, kind: 'show', slug: s.slug };
    }
    for (const v of entities.venues) {
      const score = scoreMatch(base, v.name);
      if (score > best.score) best = { score, kind: 'venue', slug: v.slug };
    }
    if (best.kind === 'show') (byShow[best.slug] ||= []).push(f.file);
    else if (best.kind === 'venue') (byVenue[best.slug] ||= []).push(f.file);
    else orphans.push(f.file);
  }

  // la plus lourde d'abord : c'est en général la version pleine résolution
  const bySize = new Map(files.map((f) => [f.file, f.bytes]));
  for (const group of [byShow, byVenue])
    for (const k of Object.keys(group)) group[k].sort((a, b) => (bySize.get(b) || 0) - (bySize.get(a) || 0));

  return { byShow, byVenue, orphans };
}

/* ---------- exécution ---------------------------------------------------- */

console.log(`\nAspiration des images de ${ORIGIN}\n`);
console.log('1/3 · parcours du site');
const found = await crawl();
if (!found.size) {
  console.error('\nAucune image trouvée. Le site est-il joignable depuis cette machine ?');
  process.exit(1);
}
console.log(`\n2/3 · téléchargement de ${found.size} image(s) uniques`);
const files = await download(found);

console.log('\n3/3 · rapprochement avec les spectacles et les salles');
const entities = await readEntities();
const manifest = assign(files, entities);
manifest.generatedFrom = ORIGIN;
await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

console.log('\nRésultat :');
for (const s of entities.shows) {
  const n = manifest.byShow[s.slug]?.length || 0;
  console.log(`  ${n ? '✓' : '·'} ${s.title.padEnd(26)} ${n} visuel(s)`);
}
for (const v of entities.venues) {
  const n = manifest.byVenue[v.slug]?.length || 0;
  if (n) console.log(`  ✓ ${v.name.padEnd(26)} ${n} visuel(s)`);
}
console.log(`  · non rattachées : ${manifest.orphans.length} (dans public/${PUBLIC_PREFIX}/)`);
console.log(`\nManifeste écrit : ${path.relative(ROOT, MANIFEST)}`);
console.log('Relancez `npm run dev` ou `npm run build` : les visuels sont pris en compte.\n');

if (!existsSync(OUT_DIR)) process.exit(1);
