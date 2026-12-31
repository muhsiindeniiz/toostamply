/**
 * Agent-readiness layer for the prerender: turns each route's crawler body into
 * semantically marked-up, fact-rich HTML and a matching JSON-LD @graph.
 *
 *  - Visible breadcrumb <nav> + BreadcrumbList schema (same trail)
 *  - Spec table, "when to use / when not to" and comparison table per tool
 *  - FAQPage schema extracted from the *visible* FAQ, so schema never drifts
 *    from what users see (fallback FAQs are rendered visibly first)
 *  - Organization / WebSite / WebPage / WebApplication|Article nodes linked by @id
 *  - Site-level <header>/<nav>/<footer> landmarks around <main>
 */

import {
  BASE, ORG_ID, WEBSITE_ID, organizationNode, websiteNode,
  CONTENT_DATES, TOOL_HUBS, TOOL_FACTS, FACT_ROUTES, routeFamily,
} from './siteFacts.mjs';

const P = '#7c3aed';
const BORDER = '1px solid #e5e7eb';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const textOf = (html) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const absUrl = (route) => (route === '/' ? BASE : `${BASE}${route}`);

// ── Dates ──────────────────────────────────────────────────────────────────
/** Stable content date (YYYY-MM-DD) for a route — never the build date. */
export function contentDate(route, post) {
  if (post) return post.updatedAt ?? post.date;
  const fam = routeFamily(route);
  return CONTENT_DATES[fam] ?? CONTENT_DATES.default;
}

// ── Breadcrumbs ────────────────────────────────────────────────────────────
function parentsFor(route) {
  const fam = routeFamily(route);
  if (fam === 'blog') return route === '/blog' ? [] : [TOOL_HUBS.blog];
  if (fam === 'color') return [TOOL_HUBS.palette, { to: '/color-wheel', label: 'Color Wheel' }];
  if (fam === 'webGradient') return [TOOL_HUBS.gradient, { to: '/gradient/web-gradients', label: 'Web Gradients' }];
  if (fam === 'scanner') return route === '/qr-scanner' ? [] : [TOOL_HUBS.scanner];
  const hub = TOOL_HUBS[fam];
  if (hub && hub.to !== route) return [hub];
  return [];
}

export function extractH1(html) {
  const m = html && html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return m ? textOf(m[1]) : null;
}

function leafLabel(route, html, meta) {
  if (route.startsWith('/blog/page/')) return `Page ${route.split('/').pop()}`;
  const h1 = extractH1(html);
  if (h1) return h1;
  return (meta?.title || route).replace(/ \| TooStamply$/, '').split(' — ')[0];
}

export function breadcrumbTrail(route, html, meta) {
  if (route === '/' || route === '/404') return null;
  return [{ label: 'Home', to: '/' }, ...parentsFor(route), { label: leafLabel(route, html, meta), to: route }];
}

function breadcrumbNav(trail) {
  const items = trail
    .map((c, i) =>
      i < trail.length - 1
        ? `<li><a href="${c.to}" style="color:${P};text-decoration:none">${esc(c.label)}</a><span aria-hidden="true" style="margin-left:6px">›</span></li>`
        : `<li aria-current="page" style="color:#444">${esc(c.label)}</li>`,
    )
    .join('');
  return `<nav aria-label="Breadcrumb" style="margin:0 0 16px;font-size:0.85rem;color:#666"><ol style="list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px">${items}</ol></nav>`;
}

// ── Fact blocks (spec table, fit guidance, comparison) ─────────────────────
const th = `style="border:${BORDER};padding:8px 12px;text-align:left;vertical-align:top;background:#f9fafb;font-weight:600"`;
const td = `style="border:${BORDER};padding:8px 12px;vertical-align:top;color:#333"`;
const h2s = (id, t) => `<h2 id="${id}" style="font-size:1.5rem;font-weight:700;margin:32px 0 12px">${t}</h2>`;
const tableWrap = (inner) => `<div style="overflow-x:auto;margin:0 0 16px"><table style="width:100%;border-collapse:collapse;font-size:0.95rem">${inner}</table></div>`;
const list = (items) => `<ul style="padding-left:24px;margin:0 0 16px;color:#555;line-height:1.8">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

function specsSection(name, rows) {
  return `<section aria-labelledby="specs">${h2s('specs', `${esc(name)} specifications`)}${tableWrap(
    `<caption style="text-align:left;color:#666;font-size:0.85rem;padding-bottom:6px">Verified technical specifications</caption><tbody>${rows
      .map(([k, v]) => `<tr><th scope="row" ${th}>${esc(k)}</th><td ${td}>${esc(v)}</td></tr>`)
      .join('')}</tbody>`,
  )}</section>`;
}

function fitSection(goodFor, notFor) {
  return `<section aria-labelledby="fit">${h2s('fit', 'When to use it — and when not to')}<h3 style="font-size:1.1rem;font-weight:600;margin:16px 0 8px">Good fit</h3>${list(goodFor)}<h3 style="font-size:1.1rem;font-weight:600;margin:16px 0 8px">Not the right tool when</h3>${list(notFor)}</section>`;
}

function compareSection(c) {
  const [first, ...rest] = c.columns;
  return `<section aria-labelledby="compare">${h2s('compare', 'How it compares')}${tableWrap(
    `<caption style="text-align:left;color:#666;font-size:0.85rem;padding-bottom:6px">${esc(c.caption)}</caption><thead><tr><th scope="col" ${th}>${esc(first)}</th>${rest
      .map((col) => `<th scope="col" ${th}>${esc(col)}</th>`)
      .join('')}</tr></thead><tbody>${c.rows
      .map(([feat, ...vals]) => `<tr><th scope="row" ${th}>${esc(feat)}</th>${vals.map((v) => `<td ${td}>${esc(v)}</td>`).join('')}</tr>`)
      .join('')}</tbody>`,
  )}</section>`;
}

function factKeyFor(route) {
  for (const [key, routes] of Object.entries(FACT_ROUTES)) if (routes.includes(route)) return key;
  return null;
}

function factsHtml(route) {
  const key = factKeyFor(route);
  if (!key) return '';
  if (key === 'bulk') {
    return specsSection('Bulk QR generator', TOOL_FACTS.bulk.specs) + fitSection(TOOL_FACTS.qr.goodFor, TOOL_FACTS.qr.notFor);
  }
  const f = TOOL_FACTS[key];
  return specsSection(f.name, f.specs) + (f.goodFor ? fitSection(f.goodFor, f.notFor) : '') + (f.compare ? compareSection(f.compare) : '');
}

// ── FAQ ────────────────────────────────────────────────────────────────────
const FAQ_HEADING = /<h2[^>]*>\s*(?:Frequently Asked Questions|Sık Sorulan Sorular|FAQs?\b[^<]*)\s*<\/h2>/gi;

/** Extract Q&A pairs from every visible FAQ section (h3 question + first p answer). */
export function extractFaqs(html) {
  const out = [];
  const seen = new Set();
  for (const m of html.matchAll(FAQ_HEADING)) {
    const rest = html.slice(m.index + m[0].length);
    const end = rest.search(/<\/section>|<h2[\s>]/i);
    const region = end === -1 ? rest : rest.slice(0, end);
    for (const x of region.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*(?:<div[^>]*>\s*)?<p[^>]*>([\s\S]*?)<\/p>/gi)) {
      const q = textOf(x[1]);
      const a = textOf(x[2]);
      if (q && a && !seen.has(q)) { seen.add(q); out.push({ q, a }); }
    }
  }
  return out;
}

function faqSectionHtml(faqs) {
  return `<section aria-labelledby="faq"><h2 id="faq" style="font-size:1.5rem;font-weight:700;margin:40px 0 16px">Frequently Asked Questions</h2>${faqs
    .map((f) => `<div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px">${esc(f.q)}</h3><p style="color:#555;line-height:1.7">${esc(f.a)}</p></div>`)
    .join('')}</section>`;
}

// ── Body enhancement ───────────────────────────────────────────────────────
function insertAfterMainOpen(html, chunk) {
  return html.replace(/<main([^>]*)>/i, (m) => `${m}${chunk}`);
}

/** Insert before the FAQ section, else before the related-links nav, else before </main>. */
function insertBeforeTail(html, chunk) {
  const faq = html.search(/<section[^>]*>\s*<h2[^>]*>\s*(?:Frequently Asked Questions|FAQ)/i);
  if (faq !== -1) return html.slice(0, faq) + chunk + html.slice(faq);
  const nav = html.search(/<nav style="margin-top:40px/);
  if (nav !== -1) return html.slice(0, nav) + chunk + html.slice(nav);
  const end = html.lastIndexOf('</main>');
  return end === -1 ? html + chunk : html.slice(0, end) + chunk + html.slice(end);
}

function insertBeforeRelated(html, chunk) {
  const nav = html.search(/<nav style="margin-top:40px/);
  if (nav !== -1) return html.slice(0, nav) + chunk + html.slice(nav);
  const end = html.lastIndexOf('</main>');
  return end === -1 ? html + chunk : html.slice(0, end) + chunk + html.slice(end);
}

/**
 * Enhance a route's crawler body. Returns the final HTML plus the breadcrumb
 * trail and FAQs that the JSON-LD must mirror.
 */
export function enhanceBody(route, bodyHtml, { meta, fallbackFaqs } = {}) {
  if (!bodyHtml) return { html: bodyHtml, crumbs: null, faqs: fallbackFaqs || [] };
  let html = bodyHtml;

  const crumbs = breadcrumbTrail(route, html, meta);
  if (crumbs) html = insertAfterMainOpen(html, breadcrumbNav(crumbs));

  const facts = factsHtml(route);
  if (facts) html = insertBeforeTail(html, facts);

  let faqs = extractFaqs(html);
  if (!faqs.length && fallbackFaqs && fallbackFaqs.length) {
    html = insertBeforeRelated(html, faqSectionHtml(fallbackFaqs));
    faqs = extractFaqs(html);
  }
  return { html, crumbs, faqs };
}

// ── Site shell (semantic landmarks around <main>) ──────────────────────────
const NAV_LINKS = [
  ['/qr', 'QR Code Generator'],
  ['/qr-scanner', 'QR Scanner'],
  ['/signatures', 'Email Signatures'],
  ['/palette', 'Color Palettes'],
  ['/invoice', 'Invoices'],
  ['/gradient', 'CSS Gradients'],
  ['/blog', 'Blog'],
];

export function siteShell(mainHtml) {
  const header = `<header style="border-bottom:${BORDER};font-family:Arial,Helvetica,sans-serif"><div style="max-width:1100px;margin:0 auto;padding:12px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px"><a href="/" style="font-weight:700;color:#1a1a1a;text-decoration:none">TooStamply</a><nav aria-label="Main"><ul style="list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px 16px;font-size:0.9rem">${NAV_LINKS.map(
    ([to, label]) => `<li><a href="${to}" style="color:#444;text-decoration:none">${label}</a></li>`,
  ).join('')}</ul></nav></div></header>`;
  const footer = `<footer style="border-top:${BORDER};margin-top:48px;font-family:Arial,Helvetica,sans-serif;font-size:0.85rem;color:#666"><div style="max-width:1100px;margin:0 auto;padding:24px 16px"><nav aria-label="Footer"><ul style="list-style:none;margin:0 0 12px;padding:0;display:flex;flex-wrap:wrap;gap:6px 16px"><li><a href="/about" style="color:#444">About</a></li><li><a href="/privacy" style="color:#444">Privacy</a></li><li><a href="/blog" style="color:#444">Blog</a></li><li><a href="/llms.txt" style="color:#444">llms.txt</a></li><li><a href="/AGENTS.md" style="color:#444">AGENTS.md</a></li></ul></nav><p style="margin:0">TooStamply — free browser-based tools. Contact: <a href="mailto:hello@toostamply.com" style="color:#444">hello@toostamply.com</a>. By the developer of <a href="https://sumatris.com/en/" style="color:#444">Sumatris</a></p></div></footer>`;
  return header + mainHtml + footer;
}

// ── JSON-LD @graph ─────────────────────────────────────────────────────────
const APP_CATEGORY = {
  qr: 'UtilitiesApplication', scanner: 'UtilitiesApplication', signature: 'BusinessApplication',
  invoice: 'BusinessApplication', palette: 'DesignApplication', gradient: 'DesignApplication',
  webGradient: 'DesignApplication', color: 'DesignApplication',
};

export function buildGraph({ route, meta, faqs, crumbs, datePublished, dateModified }) {
  const url = absUrl(route);
  const pageId = `${url}#webpage`;
  const name = meta.title.replace(/ \| TooStamply$/, '');
  const fam = routeFamily(route);
  const image = { '@type': 'ImageObject', url: `${BASE}/toostamply-og.png`, width: 1200, height: 630 };
  const modified = `${dateModified}T00:00:00+00:00`;

  const pageType =
    route === '/about' ? 'AboutPage'
      : route === '/blog' || route.startsWith('/blog/page/') ? 'CollectionPage'
        : 'WebPage';

  const webPage = {
    '@type': pageType,
    '@id': pageId,
    url,
    name,
    description: meta.description,
    inLanguage: meta.lang === 'tr' ? 'tr-TR' : 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    primaryImageOfPage: image,
    dateModified: modified,
    ...(route === '/' ? { about: { '@id': ORG_ID } } : {}),
    ...(crumbs ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  };

  const graph = [organizationNode, websiteNode, webPage];

  if (meta.type === 'WebApplication') {
    const facts = TOOL_FACTS[fam === 'webGradient' ? 'gradient' : fam];
    const app = {
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name,
      url,
      description: meta.description,
      applicationCategory: APP_CATEGORY[fam] || 'UtilitiesApplication',
      operatingSystem: 'Any (runs in a web browser)',
      browserRequirements: 'Requires JavaScript and a current web browser',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      ...(facts?.featureList ? { featureList: facts.featureList } : {}),
      image,
      provider: { '@id': ORG_ID },
      mainEntityOfPage: { '@id': pageId },
    };
    webPage.mainEntity = { '@id': app['@id'] };
    graph.push(app);
  } else if (meta.type === 'Article' || meta.type === 'BlogPosting') {
    const article = {
      '@type': route.startsWith('/blog/') ? 'BlogPosting' : 'Article',
      '@id': `${url}#article`,
      headline: name,
      description: meta.description,
      datePublished: datePublished ? `${datePublished}T00:00:00+00:00` : modified,
      dateModified: modified,
      image,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      isPartOf: { '@id': pageId },
      mainEntityOfPage: { '@id': pageId },
      inLanguage: meta.lang === 'tr' ? 'tr-TR' : 'en-US',
    };
    webPage.mainEntity = { '@id': article['@id'] };
    graph.push(article);
  }

  if (crumbs) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.label,
        item: absUrl(c.to),
      })),
    });
  }

  if (faqs && faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      isPartOf: { '@id': pageId },
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
