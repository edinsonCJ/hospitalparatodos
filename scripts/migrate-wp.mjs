import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BASE_URL = 'https://hospitalparatodos.com';

const PAGES_DIR = path.join(ROOT, 'src', 'content', 'pages');
const EVENTS_DIR = path.join(ROOT, 'src', 'content', 'events');
const UPLOADS_DIR = path.join(ROOT, 'public', 'uploads');

const SPAM_REGEX = /(mahjong|pgsoft|pragmatic|wild\s*bounty|treasures\s*of\s*aztec|slot\s*gacor|gunungmaskab|judol|togel|scatter|maxwin)/i;

const imageUrlsToDownload = new Set([
  `${BASE_URL}/wp-content/uploads/2023/06/hospital-para-todos.webp`,
  `${BASE_URL}/wp-content/uploads/2022/08/logo-2.webp`,
  `${BASE_URL}/wp-content/uploads/2022/08/favicon-150x150.png`,
  `${BASE_URL}/wp-content/uploads/2022/08/favicon-300x300.png`,
]);

function normalizeUploadUrl(url) {
  if (!url || typeof url !== 'string') return url;
  const match = url.match(/https?:\/\/(?:www\.)?hospitalparatodos\.com\/wp-content\/uploads\/([^\s"'?#]+)/i);
  if (match) {
    const cleanRel = match[1].replace(/^\/+/, '');
    imageUrlsToDownload.add(`${BASE_URL}/wp-content/uploads/${cleanRel}`);
    return `/uploads/${cleanRel}`;
  }
  return url;
}

function normalizeInternalUrl(href) {
  if (!href) return href;
  if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) return href;
  // Normalize uploads links
  if (/hospitalparatodos\.com\/wp-content\/uploads\//i.test(href)) {
    return normalizeUploadUrl(href);
  }
  // Normalize internal site links
  const match = href.match(/^https?:\/\/(?:www\.)?hospitalparatodos\.com(\/.*)?$/i);
  if (match) {
    let p = match[1] || '/';
    // Keep query/hash if present, ensure trailing slash for paths without file extension
    const [pathPart, rest] = p.split(/([?#].*)/);
    let normalizedPath = pathPart || '/';
    if (normalizedPath !== '/' && !normalizedPath.endsWith('/') && !/\.[a-z0-9]{2,5}$/i.test(normalizedPath)) {
      normalizedPath += '/';
    }
    return normalizedPath + (rest || '');
  }
  return href;
}

function decodeHtmlEntities(str = '') {
  return cheerio.load(`<div>${str}</div>`).text().trim();
}

function cleanHtml(rawHtml, pageTitle = '') {
  if (!rawHtml) return { html: '', heroImage: null, excerpt: '' };

  const $ = cheerio.load(`<div id="__root__">${rawHtml}</div>`, { decodeEntities: false });
  const root = $('#__root__');

  // Remove unwanted / bloat / dangerous elements
  root.find('script, style, noscript, iframe[src*="doubleclick"], form, input, textarea, select, button[type="submit"], svg, .elementor-screen-only, .screen-reader-text').remove();

  // Remove spam links or elements containing spam text
  root.find('a, p, div, span, li').each((_, el) => {
    const $el = $(el);
    const href = $el.attr('href') || '';
    const text = $el.text() || '';
    if (SPAM_REGEX.test(href) || (el.tagName === 'a' && SPAM_REGEX.test(text))) {
      $el.remove();
    }
  });

  // Extract hero image (first meaningful image) and rewrite all img src
  let heroImage = null;
  root.find('img').each((_, el) => {
    const $img = $(el);
    let src = $img.attr('data-src') || $img.attr('data-lazy-src') || $img.attr('src') || '';
    if (!src || src.startsWith('data:')) {
      $img.remove();
      return;
    }
    const localSrc = normalizeUploadUrl(src);
    if (!heroImage && localSrc.startsWith('/uploads/') && !/favicon|logo/i.test(localSrc)) {
      heroImage = localSrc;
    }
    $img.attr('src', localSrc);
    $img.removeAttr('srcset');
    $img.removeAttr('sizes');
    $img.removeAttr('data-src');
    $img.removeAttr('data-lazy-src');
    $img.removeAttr('class');
    $img.removeAttr('style');
    $img.attr('loading', 'lazy');
    $img.attr('decoding', 'async');
    if (!$img.attr('alt')) {
      $img.attr('alt', pageTitle);
    }
  });

  // Rewrite all anchor hrefs
  root.find('a').each((_, el) => {
    const $a = $(el);
    const href = $a.attr('href');
    if (!href) return;
    if (SPAM_REGEX.test(href)) {
      $a.remove();
      return;
    }
    $a.attr('href', normalizeInternalUrl(href));
    $a.removeAttr('class');
    $a.removeAttr('style');
  });

  // Extract clean semantic blocks in document order
  const blocks = [];
  const seenTexts = new Set();

  function walk(node) {
    const $node = $(node);
    const tag = node.tagName ? node.tagName.toLowerCase() : '';

    if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tag)) {
      const txt = $node.text().replace(/\s+/g, ' ').trim();
      if (!txt || SPAM_REGEX.test(txt)) return;
      // Avoid repeating exact same heading consecutively
      const key = `${tag}:${txt}`;
      if (seenTexts.has(key) && blocks.length < 3) return;
      seenTexts.add(key);
      // Demote h1 inside body to h2 so the page only has one H1 in the hero header
      const outTag = tag === 'h1' ? 'h2' : tag;
      blocks.push(`<${outTag}>${$node.html().trim()}</${outTag}>`);
      return;
    }

    if (tag === 'p') {
      const hasImg = $node.find('img').length > 0;
      const txt = $node.text().replace(/\s+/g, ' ').trim();
      if ((!txt && !hasImg) || SPAM_REGEX.test(txt)) return;
      $node.removeAttr('class').removeAttr('style');
      blocks.push($.html($node));
      return;
    }

    if (tag === 'ul' || tag === 'ol') {
      const txt = $node.text().replace(/\s+/g, ' ').trim();
      if (!txt || SPAM_REGEX.test(txt)) return;
      $node.removeAttr('class').removeAttr('style');
      $node.find('li').each((_, li) => {
        $(li).removeAttr('class').removeAttr('style');
      });
      blocks.push($.html($node));
      return;
    }

    if (tag === 'blockquote' || tag === 'table') {
      const txt = $node.text().replace(/\s+/g, ' ').trim();
      if (!txt || SPAM_REGEX.test(txt)) return;
      $node.removeAttr('class').removeAttr('style');
      blocks.push($.html($node));
      return;
    }

    if (tag === 'img') {
      const src = $node.attr('src');
      if (src) {
        blocks.push(`<figure><img src="${src}" alt="${($node.attr('alt') || pageTitle).replace(/"/g, '&quot;')}" loading="lazy" decoding="async" /></figure>`);
      }
      return;
    }

    if (tag === 'iframe') {
      const src = $node.attr('src') || '';
      if (/google\.com\/maps|youtube\.com|youtu\.be/i.test(src)) {
        blocks.push(`<div class="my-6 aspect-video overflow-hidden rounded-xl border border-slate-200"><iframe src="${src}" class="h-full w-full" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>`);
      }
      return;
    }

    // For Elementor CTA buttons (<a> directly inside a widget without <p>)
    if (tag === 'a') {
      const txt = $node.text().replace(/\s+/g, ' ').trim();
      const href = $node.attr('href');
      if (txt && href && !SPAM_REGEX.test(txt) && !SPAM_REGEX.test(href)) {
        blocks.push(`<p><a href="${href}" class="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white no-underline transition hover:bg-emerald-800">${txt}</a></p>`);
      }
      return;
    }

    // Recurse into children
    $node.contents().each((_, child) => {
      if (child.type === 'tag') {
        walk(child);
      } else if (child.type === 'text') {
        const t = (child.data || '').replace(/\s+/g, ' ').trim();
        if (t.length > 25 && !SPAM_REGEX.test(t)) {
          blocks.push(`<p>${t}</p>`);
        }
      }
    });
  }

  walk(root[0]);

  const html = blocks.join('\n');
  const plainText = cheerio.load(html).text().replace(/\s+/g, ' ').trim();
  const excerpt = plainText.slice(0, 180) + (plainText.length > 180 ? '…' : '');

  return { html, heroImage, excerpt };
}

function extractYoastFromJson(yoast = {}, fallbackTitle = '', canonicalPath = '/') {
  const ogImages = Array.isArray(yoast.og_image) ? yoast.og_image : [];
  const rawOgImg = ogImages[0]?.url || null;
  const ogImage = rawOgImg ? normalizeUploadUrl(rawOgImg) : null;

  return {
    title: yoast.title || `${fallbackTitle} - Hospital para Todos`,
    description: yoast.description || yoast.og_description || '',
    canonical: `${BASE_URL}${canonicalPath}`,
    robots: yoast.robots
      ? Object.values(yoast.robots).filter(Boolean).join(', ')
      : 'index, follow',
    ogType: yoast.og_type || 'article',
    ogTitle: yoast.og_title || yoast.title || fallbackTitle,
    ogDescription: yoast.og_description || yoast.description || '',
    ogImage,
    modifiedTime: yoast.article_modified_time || null,
  };
}

async function fetchSitemapUrls(sitemapPath) {
  const res = await fetch(`${BASE_URL}/${sitemapPath}`);
  if (!res.ok) return [];
  const xml = await res.text();
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  return matches.filter((u) => !/\.(jpg|jpeg|png|webp|gif|svg|pdf)$/i.test(u));
}

async function fetchEventPage(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const html = await res.text();
  const $ = cheerio.load(html);

  const title =
    $('h1').first().text().replace(/\s+/g, ' ').trim() ||
    $('meta[property="og:title"]').attr('content') ||
    $('title').text().trim();

  const metaTitle = $('title').text().trim() || title;
  const metaDesc =
    $('meta[name="description"]').attr('content') ||
    $('meta[property="og:description"]').attr('content') ||
    '';
  const rawOgImg = $('meta[property="og:image"]').attr('content') || null;
  const ogImage = rawOgImg ? normalizeUploadUrl(rawOgImg) : null;
  const modifiedTime = $('meta[property="article:modified_time"]').attr('content') || null;

  // Try common WP/Elementor main content containers
  const mainEl =
    $('article .entry-content').first().length
      ? $('article .entry-content').first()
      : $('main').first().length
        ? $('main').first()
        : $('article').first();

  const cleaned = cleanHtml(mainEl.html() || '', title);
  const urlObj = new URL(url);
  const slug = urlObj.pathname.replace(/^\/event\/|\/$/g, '');

  return {
    slug,
    wpPath: urlObj.pathname,
    title: decodeHtmlEntities(title),
    date: modifiedTime || '2023-10-03T13:22:53+00:00',
    modified: modifiedTime || '2023-10-03T13:22:53+00:00',
    heroImage: cleaned.heroImage || ogImage,
    excerpt: cleaned.excerpt || metaDesc,
    yoast: {
      title: metaTitle,
      description: metaDesc,
      canonical: `${BASE_URL}${urlObj.pathname}`,
      robots: 'index, follow',
      ogType: 'article',
      ogTitle: metaTitle,
      ogDescription: metaDesc,
      ogImage: ogImage || cleaned.heroImage,
      modifiedTime,
    },
    html: cleaned.html,
  };
}

async function downloadAllImages() {
  const urls = [...imageUrlsToDownload];
  console.log(`\nDescargando ${urls.length} imágenes a public/uploads/...`);
  let ok = 0;
  let skipped = 0;
  let failed = 0;

  const CONCURRENCY = 6;
  let idx = 0;

  async function worker() {
    while (idx < urls.length) {
      const url = urls[idx++];
      const match = url.match(/\/wp-content\/uploads\/(.+)$/i);
      if (!match) continue;
      const relPath = match[1].split('?')[0];
      const destPath = path.join(UPLOADS_DIR, ...relPath.split('/'));

      try {
        await fs.access(destPath);
        skipped++;
        continue;
      } catch {
        // file does not exist yet
      }

      try {
        await fs.mkdir(path.dirname(destPath), { recursive: true });
        const res = await fetch(url);
        if (!res.ok) {
          failed++;
          continue;
        }
        const buf = Buffer.from(await res.arrayBuffer());
        await fs.writeFile(destPath, buf);
        ok++;
      } catch {
        failed++;
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  console.log(`Imágenes -> descargadas: ${ok}, ya existentes: ${skipped}, fallidas: ${failed}`);
}

async function main() {
  await fs.mkdir(PAGES_DIR, { recursive: true });
  await fs.mkdir(EVENTS_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });

  console.log('1. Obteniendo inventario de sitemaps originales...');
  const [pageSitemapUrls, eventSitemapUrls, eventCatSitemapUrls] = await Promise.all([
    fetchSitemapUrls('page-sitemap.xml'),
    fetchSitemapUrls('event-sitemap.xml'),
    fetchSitemapUrls('event_cat-sitemap.xml'),
  ]);

  const inventory = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    pages: pageSitemapUrls,
    events: eventSitemapUrls,
    eventCategories: eventCatSitemapUrls,
    allUrls: [...new Set([...pageSitemapUrls, ...eventSitemapUrls, ...eventCatSitemapUrls])],
  };

  await fs.writeFile(
    path.join(ROOT, 'scripts', 'url-inventory.json'),
    JSON.stringify(inventory, null, 2),
    'utf-8'
  );
  console.log(`   Inventario guardado: ${inventory.allUrls.length} URLs totales.`);

  console.log('2. Extrayendo páginas desde WP REST API...');
  const pagesRes = await fetch(`${BASE_URL}/wp-json/wp/v2/pages?per_page=100`);
  if (!pagesRes.ok) throw new Error(`WP API error: ${pagesRes.status}`);
  const wpPages = await pagesRes.json();
  console.log(`   Recibidas ${wpPages.length} páginas.`);

  for (const p of wpPages) {
    const urlObj = new URL(p.link);
    const wpPath = urlObj.pathname; // e.g. "/" or "/laboratorio-clinico/"
    const isHome = wpPath === '/';
    const slug = isHome ? 'index' : wpPath.replace(/^\/|\/$/g, '');
    const title = decodeHtmlEntities(p.title?.rendered || slug);
    const cleaned = cleanHtml(p.content?.rendered || '', title);
    const yoast = extractYoastFromJson(p.yoast_head_json, title, wpPath);

    const record = {
      id: p.id,
      slug,
      wpPath,
      isHome,
      title,
      date: p.date_gmt || p.date,
      modified: p.modified_gmt || p.modified,
      heroImage: cleaned.heroImage || yoast.ogImage,
      excerpt: cleaned.excerpt || yoast.description,
      yoast,
      html: cleaned.html,
    };

    await fs.writeFile(
      path.join(PAGES_DIR, `${slug}.json`),
      JSON.stringify(record, null, 2),
      'utf-8'
    );
  }
  console.log(`   Escritas ${wpPages.length} páginas en src/content/pages/.`);

  console.log('3. Extrayendo eventos desde event-sitemap.xml...');
  const individualEventUrls = eventSitemapUrls.filter((u) => {
    const p = new URL(u).pathname;
    return p !== '/event/' && p.startsWith('/event/');
  });

  for (const evUrl of individualEventUrls) {
    try {
      const ev = await fetchEventPage(evUrl);
      await fs.writeFile(
        path.join(EVENTS_DIR, `${ev.slug}.json`),
        JSON.stringify(ev, null, 2),
        'utf-8'
      );
      console.log(`   Evento migrado: ${ev.wpPath}`);
    } catch (err) {
      console.error(`   Error migrando evento ${evUrl}:`, err.message);
    }
  }

  console.log('4. Descargando imágenes locales...');
  await downloadAllImages();

  console.log('\n¡Migración de datos completada con éxito!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
