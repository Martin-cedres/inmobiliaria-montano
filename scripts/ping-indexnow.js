#!/usr/bin/env node
/**
 * Notificador CLI de IndexNow para Bing, Copilot, ChatGPT Search y motores compatibles.
 * Uso:
 *   node scripts/ping-indexnow.js                    -> Lee todas las URLs de sitemap.xml
 *   node scripts/ping-indexnow.js / /alquileres-...  -> Envía rutas o URLs específicas
 *   node scripts/ping-indexnow.js --dry-run          -> Muestra payload sin enviar requests
 */

const fs = require('node:fs');
const path = require('node:path');

function loadEnvFallback(filename) {
  const envPath = path.join(process.cwd(), filename);
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFallback('.env.local');
loadEnvFallback('.env.production');

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inmobiliariamontano.uy'
).replace(/\/+$/, '');
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'inmobiliariamontanoindexkey2026';
const HOST = new URL(SITE_URL).host;
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const BATCH_SIZE = 10000;

function normalizeUrl(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed.replace(/^https?:\/\/[^/]+/, SITE_URL);
  }
  const withSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${SITE_URL}${withSlash}`;
}

async function fetchUrlsFromSitemap() {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  const res = await fetch(sitemapUrl);
  if (!res.ok) {
    throw new Error(`No se pudo obtener ${sitemapUrl}: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const matches = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)];
  return matches.map((m) => m[1]).filter(Boolean);
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const routeArgs = args.filter((a) => !a.startsWith('--'));

  let rawUrls = [];
  if (routeArgs.length > 0) {
    rawUrls = routeArgs;
  } else {
    console.log(`Consultando sitemap: ${SITE_URL}/sitemap.xml ...`);
    rawUrls = await fetchUrlsFromSitemap();
  }

  const urlList = [...new Set(rawUrls.map(normalizeUrl).filter(Boolean))];
  if (urlList.length === 0) {
    console.log('No hay URLs para enviar.');
    return;
  }

  for (let i = 0; i < urlList.length; i += BATCH_SIZE) {
    const batch = urlList.slice(i, i + BATCH_SIZE);
    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: batch,
    };

    if (dryRun) {
      console.log(`[DRY-RUN] Lote ${Math.floor(i / BATCH_SIZE) + 1} (${batch.length} URLs):`);
      console.log(JSON.stringify(payload, null, 2));
      continue;
    }

    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    if (res.status === 200 || res.status === 202) {
      console.log(
        `[OK] IndexNow aceptó ${batch.length} URLs (HTTP ${res.status}) — keyLocation: ${KEY_LOCATION}`
      );
    } else {
      const body = await res.text().catch(() => '');
      console.error(`[ERROR] IndexNow respondió HTTP ${res.status}: ${body}`);
      process.exitCode = 1;
    }
  }
}

main().catch((err) => {
  console.error('[ERROR] Fallo en ping-indexnow:', err.message);
  process.exit(1);
});
