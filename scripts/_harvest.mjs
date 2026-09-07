/**
 * Keyword harvester (one-off). Scrapes Google Autocomplete for a set of seeds,
 * expanded with a-z and high-intent modifiers, to surface long-tail queries
 * that keyword tools often show as "0 volume". Writes ranked clusters to
 * /tmp/claude-501/kw/. Run: node scripts/_harvest.mjs
 */
import fs from 'fs';

const OUT = '/tmp/claude-501/kw';
fs.mkdirSync(OUT, { recursive: true });

const seeds = {
  qr: 'qr code generator',
  qrFor: 'qr code for',
  wifiQr: 'wifi qr code',
  signature: 'email signature',
  signatureGen: 'email signature generator',
  palette: 'color palette',
  colorHex: 'color hex code',
  invoice: 'invoice generator',
  invoiceTemplate: 'invoice template',
  gradient: 'css gradient',
  gradientGen: 'css gradient generator',
};

const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
const modifiers = [
  'free', 'online', 'best', 'no signup', 'without watermark', 'with logo',
  'for business', 'for', 'how to', 'template', 'app', 'download', 'maker',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function suggest(q) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return [];
    const buf = await res.arrayBuffer();
    // Decode as latin1 then fix — endpoint is latin1-ish; strip non-ascii noise.
    const text = Buffer.from(buf).toString('utf8');
    const data = JSON.parse(text);
    return Array.isArray(data?.[1]) ? data[1] : [];
  } catch {
    return [];
  }
}

async function harvestSeed(name, seed) {
  const freq = new Map();
  const queries = [seed, ...alphabet.map((l) => `${seed} ${l}`), ...modifiers.map((m) => `${seed} ${m}`), ...modifiers.map((m) => `${m} ${seed}`)];
  for (const q of queries) {
    const sugg = await suggest(q);
    for (const s of sugg) {
      const clean = s.replace(/[^\x20-\x7e]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (!clean || clean.length < 4) continue;
      freq.set(clean, (freq.get(clean) || 0) + 1);
    }
    await sleep(120); // be polite
  }
  const ranked = [...freq.entries()].sort((a, b) => b[1] - a[1]).map(([kw, n]) => ({ kw, n }));
  fs.writeFileSync(`${OUT}/${name}.json`, JSON.stringify(ranked, null, 2));
  console.log(`${name.padEnd(16)} seed="${seed}"  ${ranked.length} unique phrases`);
  return ranked;
}

const all = {};
for (const [name, seed] of Object.entries(seeds)) {
  all[name] = await harvestSeed(name, seed);
}

// Flatten a combined, deduped master list.
const master = new Map();
for (const rows of Object.values(all)) {
  for (const { kw, n } of rows) master.set(kw, Math.max(master.get(kw) || 0, n));
}
const masterRanked = [...master.entries()].sort((a, b) => b[1] - a[1]).map(([kw, n]) => ({ kw, n }));
fs.writeFileSync(`${OUT}/_master.json`, JSON.stringify(masterRanked, null, 2));
console.log(`\nMASTER: ${masterRanked.length} unique phrases across all seeds`);
