import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const SPAM_REGEX = /(mahjong|pgsoft|pragmatic|wild\s*bounty|treasures\s*of\s*aztec|slot\s*gacor|gunungmaskab)/i;

async function fileExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const inventoryRaw = await fs.readFile(path.join(ROOT, 'scripts', 'url-inventory.json'), 'utf-8');
  const inventory = JSON.parse(inventoryRaw);

  let okCount = 0;
  const missingUrls = [];
  const canonicalMismatches = [];
  const spamFound = [];
  const brokenImages = new Set();
  const incomingLinks = new Map();
  for (const fullUrl of inventory.allUrls) {
    incomingLinks.set(new URL(fullUrl).pathname, 0);
  }
  let totalArticleContextualLinks = 0;

  for (const fullUrl of inventory.allUrls) {
    const pathname = new URL(fullUrl).pathname; // e.g. "/" or "/laboratorio-clinico/"
    const relDir = pathname === '/' ? '' : pathname.replace(/^\/|\/$/g, '');
    const htmlFile = path.join(DIST, relDir, 'index.html');

    if (!(await fileExists(htmlFile))) {
      missingUrls.push(fullUrl);
      continue;
    }

    const html = await fs.readFile(htmlFile, 'utf-8');

    // Count internal links pointing to other inventory URLs
    const seenTargets = new Set();
    for (const m of html.matchAll(/<a\b[^>]+href=["'](\/[^"'#?]*)["']/gi)) {
      const target = m[1];
      if (target !== pathname && incomingLinks.has(target) && !seenTargets.has(target)) {
        seenTargets.add(target);
        incomingLinks.set(target, (incomingLinks.get(target) || 0) + 1);
      }
    }

    // Count contextual links inside <article>
    const articleMatch = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
    if (articleMatch) {
      const artLinks = [...articleMatch[1].matchAll(/<a\b[^>]+href=["'](\/[^"'#?]*)["']/gi)];
      totalArticleContextualLinks += artLinks.length;
    }

    // Check canonical
    const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
    const canonical = canonMatch ? canonMatch[1] : null;
    if (canonical !== fullUrl) {
      canonicalMismatches.push({ expected: fullUrl, actual: canonical });
    }

    // Check spam
    if (SPAM_REGEX.test(html)) {
      spamFound.push(fullUrl);
    }

    // Check local /uploads/ images
    for (const m of html.matchAll(/(?:src|content)=["'](?:https:\/\/hospitalparatodos\.com)?(\/uploads\/[^"']+)["']/gi)) {
      const imgRel = m[1].replace(/^\/+/, '');
      const imgFile = path.join(DIST, ...imgRel.split('/'));
      if (!(await fileExists(imgFile))) {
        brokenImages.add(`${pathname} -> ${m[1]}`);
      }
    }

    okCount++;
  }

  // Check essential build files
  const hasSitemap = await fileExists(path.join(DIST, 'sitemap-index.xml'));
  const hasRobots = await fileExists(path.join(DIST, 'robots.txt'));
  const hasHtaccess = await fileExists(path.join(DIST, '.htaccess'));

  const orphanPages = [...incomingLinks.entries()]
    .filter(([, count]) => count === 0)
    .map(([p]) => p);

  console.log('=== AUDITORÍA SEO POST-BUILD ===');
  console.log(`URLs verificadas: ${okCount}/${inventory.allUrls.length}`);
  console.log(`Sitemap generado (sitemap-index.xml): ${hasSitemap ? 'OK' : 'FALTA'}`);
  console.log(`robots.txt en dist/: ${hasRobots ? 'OK' : 'FALTA'}`);
  console.log(`.htaccess en dist/: ${hasHtaccess ? 'OK' : 'FALTA'}`);
  console.log(`URLs faltantes (404): ${missingUrls.length}`);
  console.log(`Diferencias en canonical: ${canonicalMismatches.length}`);
  console.log(`Rastros de spam: ${spamFound.length}`);
  console.log(`Imágenes locales rotas: ${brokenImages.size}`);
  console.log(`Páginas huérfanas (sin enlaces internos): ${orphanPages.length}`);
  console.log(`Enlaces contextuales dentro de artículos: ${totalArticleContextualLinks}`);

  if (orphanPages.length) console.log('\nHUÉRFANAS:', orphanPages);

  if (missingUrls.length) console.log('\nFALTANTES:', missingUrls);
  if (canonicalMismatches.length) console.log('\nCANONICAL MISMATCH:', canonicalMismatches);
  if (spamFound.length) console.log('\nSPAM:', spamFound);
  if (brokenImages.size) console.log('\nIMÁGENES ROTAS:', [...brokenImages]);

  if (missingUrls.length > 0 || canonicalMismatches.length > 0 || spamFound.length > 0 || !hasSitemap || !hasHtaccess) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
