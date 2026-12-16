import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const config = JSON.parse(await readFile(new URL('./indexnow.config.json', import.meta.url), 'utf8'));
const { host, key } = config;
assert.ok(host && /^[a-z0-9.-]+$/i.test(host), 'Invalid host in scripts/indexnow.config.json');
assert.ok(key && /^[a-f0-9]{8,128}$/.test(key), 'Invalid IndexNow key in scripts/indexnow.config.json');

const keyLocation = `https://${host}/${key}.txt`;
const args = process.argv.slice(2);
let dryRun = false;
let useLocal = false;
let endpoint = 'https://api.indexnow.org/indexnow';
const rawTargets = [];

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--dry-run') {
    dryRun = true;
  } else if (arg === '--local') {
    useLocal = true;
  } else if (arg === '--endpoint') {
    endpoint = args[++i] ?? '';
    assert.ok(endpoint, '--endpoint requires a URL value');
  } else if (arg.startsWith('--endpoint=')) {
    endpoint = arg.slice('--endpoint='.length);
    assert.ok(endpoint, '--endpoint requires a URL value');
  } else if (arg.startsWith('-')) {
    throw new Error(`Unknown option: ${arg}`);
  } else {
    rawTargets.push(arg);
  }
}

/**
 * Normalize and validate candidate URLs against the configured canonical host.
 */
function normalizeUrls(candidates) {
  const seen = new Set();
  const normalized = [];
  for (const item of candidates) {
    const trimmed = item.trim();
    if (!trimmed) continue;
    const url = trimmed.startsWith('/') ? new URL(trimmed, `https://${host}`) : new URL(trimmed);
    assert.equal(url.protocol, 'https:', `IndexNow URL must use https: ${url.href}`);
    assert.equal(url.hostname, host, `IndexNow URL hostname must match ${host}: ${url.href}`);
    if (!seen.has(url.href)) {
      seen.add(url.href);
      normalized.push(url.href);
    }
  }
  return normalized;
}

/**
 * Load canonical URLs from either the local built sitemap or live production sitemap.
 */
async function loadSitemapUrls() {
  let xml;
  if (useLocal) {
    xml = await readFile(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
  } else {
    const sitemapUrl = `https://${host}/sitemap-0.xml`;
    const res = await fetch(sitemapUrl, { signal: AbortSignal.timeout(20_000) });
    assert.equal(res.status, 200, `Failed to fetch ${sitemapUrl}: HTTP ${res.status}`);
    xml = await res.text();
  }
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const candidates = rawTargets.length > 0 ? rawTargets : await loadSitemapUrls();
const urlList = normalizeUrls(candidates);
assert.ok(urlList.length > 0, 'No valid URLs found to submit to IndexNow');

if (dryRun) {
  console.log(JSON.stringify({
    dryRun: true,
    endpoint,
    host,
    keyLocation,
    urlCount: urlList.length,
    sampleUrls: urlList.slice(0, 5),
  }, null, 2));
  process.exit(0);
}

// Preflight check: verify the live verification key file is reachable and matches our key.
const keyRes = await fetch(keyLocation, { signal: AbortSignal.timeout(20_000) });
const keyBody = (await keyRes.text()).trim();
assert.equal(keyRes.status, 200, `Preflight key check failed for ${keyLocation}: HTTP ${keyRes.status}`);
assert.equal(keyBody, key, `Preflight key mismatch at ${keyLocation}`);
console.log(`Preflight OK: ${keyLocation} returned HTTP 200 with expected key.`);

const BATCH_SIZE = 10_000;
for (let offset = 0; offset < urlList.length; offset += BATCH_SIZE) {
  const batch = urlList.slice(offset, offset + BATCH_SIZE);
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList: batch }),
    signal: AbortSignal.timeout(30_000),
  });
  const body = (await res.text()).trim();
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow submission failed (HTTP ${res.status}): ${body || 'empty response'}`);
  }
  console.log(`IndexNow batch accepted: HTTP ${res.status}, submitted ${batch.length} URL(s)${body ? ` (${body})` : ''}.`);
}
