import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const inv = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts', 'url-inventory.json'), 'utf8'));

const report = {
  totalPages: inv.allUrls.length,
  missingPages: [],
  titles: new Map(),
  descs: new Map(),
  titleIssues: [],
  descIssues: [],
  h1Issues: [],
  thinPages: [],
  missingAlt: [],
  brokenInternalLinks: new Set(),
  brokenImages: new Set(),
  ogMissing: [],
  schemaErrors: [],
  incoming: new Map(),
};

for (const u of inv.allUrls) report.incoming.set(new URL(u).pathname, 0);
const validPaths = new Set(inv.allUrls.map((u) => new URL(u).pathname));

for (const fullUrl of inv.allUrls) {
  const p = new URL(fullUrl).pathname;
  const relDir = p === '/' ? '' : p.replace(/^\/|\/$/g, '');
  const htmlFile = path.join(DIST, relDir, 'index.html');
  if (!fs.existsSync(htmlFile)) {
    report.missingPages.push(p);
    continue;
  }
  const html = fs.readFileSync(htmlFile, 'utf8');
  const $ = cheerio.load(html);

  const title = $('title').text().trim();
  const desc = ($('meta[name="description"]').attr('content') || '').trim();
  const h1s = $('h1')
    .map((_, el) => $(el).text().trim())
    .get();

  if (!title) report.titleIssues.push({ p, issue: 'Sin title' });
  else if (title.length < 25 || title.length > 65) report.titleIssues.push({ p, len: title.length, title });
  report.titles.set(title, [...(report.titles.get(title) || []), p]);

  if (!desc) report.descIssues.push({ p, issue: 'Sin meta description' });
  else if (desc.length < 70 || desc.length > 165) report.descIssues.push({ p, len: desc.length, preview: desc.slice(0, 75) });
  report.descs.set(desc, [...(report.descs.get(desc) || []), p]);

  if (h1s.length !== 1) report.h1Issues.push({ p, count: h1s.length });

  const mainText = $('main').text().replace(/\s+/g, ' ').trim();
  const words = mainText ? mainText.split(' ').length : 0;
  if (words < 220) report.thinPages.push({ p, words });

  $('img').each((_, el) => {
    const src = $(el).attr('src') || '';
    const alt = ($(el).attr('alt') || '').trim();
    if (!alt) report.missingAlt.push({ p, src });
    if (src.startsWith('/')) {
      const f = path.join(DIST, ...src.replace(/^\/+/, '').split('/'));
      if (!fs.existsSync(f)) report.brokenImages.add(`${p} -> ${src}`);
    }
  });

  if (!$('meta[property="og:title"]').attr('content') || !$('meta[property="og:image"]').attr('content')) {
    report.ogMissing.push(p);
  }

  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      JSON.parse($(el).html() || '');
    } catch (e) {
      report.schemaErrors.push({ p, err: e.message });
    }
  });

  const seen = new Set();
  $('a[href^="/"]').each((_, el) => {
    const href = ($(el).attr('href') || '').split('#')[0].split('?')[0];
    if (!href || href === '/sitemap-index.xml') return;
    if (href !== p && validPaths.has(href) && !seen.has(href)) {
      seen.add(href);
      report.incoming.set(href, (report.incoming.get(href) || 0) + 1);
    }
    const tRel = href === '/' ? '' : href.replace(/^\/|\/$/g, '');
    const tHtml = path.join(DIST, tRel, 'index.html');
    const tFile = path.join(DIST, ...href.replace(/^\/+/, '').split('/'));
    if (!fs.existsSync(tHtml) && !fs.existsSync(tFile)) {
      report.brokenInternalLinks.add(`${p} -> ${href}`);
    }
  });
}

function walkFiles(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walkFiles(full));
    else out.push({ path: path.relative(DIST, full), size: fs.statSync(full).size });
  }
  return out;
}

const allDistFiles = walkFiles(DIST);
const cssFiles = allDistFiles.filter((f) => f.path.endsWith('.css'));
const jsFiles = allDistFiles.filter((f) => f.path.endsWith('.js'));
const largeImgs = allDistFiles
  .filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f.path))
  .sort((a, b) => b.size - a.size)
  .slice(0, 8)
  .map((f) => ({ file: f.path, kb: Math.round(f.size / 1024) }));

const dupTitles = [...report.titles.entries()].filter(([, arr]) => arr.length > 1);
const dupDescs = [...report.descs.entries()].filter(([d, arr]) => d && arr.length > 1);
const orphans = [...report.incoming.entries()].filter(([, c]) => c === 0).map(([p]) => p);
const minIncoming = [...report.incoming.entries()].sort((a, b) => a[1] - b[1]).slice(0, 6);

console.log(
  JSON.stringify(
    {
      summary: {
        totalPages: report.totalPages,
        missingPages: report.missingPages.length,
        h1Issues: report.h1Issues.length,
        duplicateTitles: dupTitles.length,
        duplicateDescs: dupDescs.length,
        titleLengthWarnings: report.titleIssues.length,
        descLengthWarnings: report.descIssues.length,
        thinPagesCount: report.thinPages.length,
        missingAltCount: report.missingAlt.length,
        brokenImagesCount: report.brokenImages.size,
        brokenInternalLinksCount: report.brokenInternalLinks.size,
        ogMissingCount: report.ogMissing.length,
        schemaErrorsCount: report.schemaErrors.length,
        orphanPagesCount: orphans.length,
        cssTotalKB: Math.round(cssFiles.reduce((s, f) => s + f.size, 0) / 1024),
        jsTotalKB: Math.round(jsFiles.reduce((s, f) => s + f.size, 0) / 1024),
      },
      titleIssues: report.titleIssues,
      descIssues: report.descIssues.slice(0, 15),
      dupTitles,
      dupDescs,
      thinPages: report.thinPages,
      brokenInternalLinks: [...report.brokenInternalLinks],
      minIncoming,
      largeImgs,
    },
    null,
    2
  )
);
