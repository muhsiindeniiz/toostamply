/**
 * Minimal, dependency-free Markdown → HTML renderer used at build time by
 * scripts/prerender.mjs to produce crawler-visible article HTML.
 *
 * Supports the subset of Markdown used across blogPosts.ts content:
 *   ## / ### headings, unordered (- ) and ordered (1. ) lists,
 *   pipe tables, fenced code blocks, blockquotes, horizontal rules,
 *   and inline **bold**, `code`, and [links](/path).
 *
 * Output is inline-styled so it renders correctly as static HTML before the
 * React app hydrates and replaces #root.
 */

const esc = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** Inline: escape first, then re-introduce the handful of allowed tags. */
function inline(text) {
  let out = esc(text);
  // links [label](href) — href is a local path or absolute URL from our own data
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, href) => {
    const safe = href.replace(/"/g, '&quot;');
    return `<a href="${safe}" style="color:#7c3aed;text-decoration:none">${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/`([^`]+)`/g, '<code style="background:#f3f4f6;padding:1px 5px;border-radius:4px;font-size:0.9em">$1</code>');
  return out;
}

export function renderMarkdown(md) {
  const lines = md.split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(esc(lines[i]));
        i++;
      }
      i++; // closing fence
      out.push(
        `<pre style="background:#f3f4f6;border-radius:8px;padding:16px;overflow-x:auto;margin:0 0 16px"><code style="font-size:0.9em">${code.join('\n')}</code></pre>`,
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith('### ')) {
      out.push(`<h3 style="font-size:1.15rem;font-weight:600;margin:24px 0 8px;color:#1a1a1a">${inline(trimmed.slice(4))}</h3>`);
      i++;
      continue;
    }
    if (trimmed.startsWith('## ')) {
      out.push(`<h2 style="font-size:1.5rem;font-weight:700;margin:32px 0 12px;color:#1a1a1a">${inline(trimmed.slice(3))}</h2>`);
      i++;
      continue;
    }
    if (trimmed.startsWith('# ')) {
      out.push(`<h2 style="font-size:1.6rem;font-weight:700;margin:32px 0 12px;color:#1a1a1a">${inline(trimmed.slice(2))}</h2>`);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      out.push('<hr style="border:0;border-top:1px solid #e5e7eb;margin:32px 0" />');
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quote.push(lines[i].trim().slice(2));
        i++;
      }
      out.push(
        `<blockquote style="border-left:4px solid #7c3aed;padding-left:16px;margin:0 0 16px;color:#555;font-style:italic">${inline(quote.join(' '))}</blockquote>`,
      );
      continue;
    }

    // Pipe table
    if (trimmed.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const row = lines[i].trim();
        if (!/^\|[\s:|-]+\|?$/.test(row)) {
          rows.push(row.split('|').filter((c) => c.trim() !== '' || false).map((c) => c.trim()).filter((_, idx, arr) => !(idx === 0 && arr[0] === '') ));
        }
        i++;
      }
      if (rows.length) {
        const [header, ...body] = rows;
        const thead = `<thead><tr>${header
          .map((h) => `<th style="border:1px solid #e5e7eb;padding:8px 12px;background:#f9fafb;text-align:left;font-size:0.9em">${inline(h)}</th>`)
          .join('')}</tr></thead>`;
        const tbody = `<tbody>${body
          .map(
            (r) =>
              `<tr>${r
                .map((c) => `<td style="border:1px solid #e5e7eb;padding:8px 12px;font-size:0.9em;color:#555">${inline(c)}</td>`)
                .join('')}</tr>`,
          )
          .join('')}</tbody>`;
        out.push(
          `<div style="overflow-x:auto;margin:0 0 16px"><table style="width:100%;border-collapse:collapse">${thead}${tbody}</table></div>`,
        );
      }
      continue;
    }

    // Unordered list
    if (/^[-*] /.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*] /.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*] /, ''));
        i++;
      }
      out.push(
        `<ul style="padding-left:24px;margin:0 0 16px;color:#555;line-height:1.7">${items
          .map((it) => `<li style="margin-bottom:4px">${inline(it)}</li>`)
          .join('')}</ul>`,
      );
      continue;
    }

    // Ordered list
    if (/^\d+\. /.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\. /, ''));
        i++;
      }
      out.push(
        `<ol style="padding-left:24px;margin:0 0 16px;color:#555;line-height:1.7">${items
          .map((it) => `<li style="margin-bottom:4px">${inline(it)}</li>`)
          .join('')}</ol>`,
      );
      continue;
    }

    // Paragraph
    out.push(`<p style="color:#555;line-height:1.75;margin:0 0 16px">${inline(trimmed)}</p>`);
    i++;
  }

  return out.join('\n');
}

/** Build the full crawler-visible <main> for a blog post. */
export function renderBlogPostBody(post, base) {
  const tr = post.lang === 'tr';
  const locale = tr ? 'tr-TR' : 'en-US';
  const catLabel = {
    qr: 'QR Codes',
    signature: 'Email Signatures',
    palette: 'Color Palettes',
    invoice: 'Invoices',
    gradient: 'CSS Gradients',
  }[post.category] || 'Guides';

  const toolLink = {
    qr: { to: '/qr', label: 'QR Code Generator' },
    signature: { to: '/signatures', label: 'Email Signature Generator' },
    palette: { to: '/palette', label: 'Color Palette Generator' },
    invoice: { to: '/invoice', label: 'Invoice Generator' },
    gradient: { to: '/gradient', label: 'CSS Gradient Generator' },
  }[post.category] || { to: '/', label: 'Free Tools' };
  const trTool = { qr: 'QR Kod Oluşturucu', signature: 'E-posta İmzası Oluşturucu', palette: 'Renk Paleti Oluşturucu', invoice: 'Fatura Oluşturucu', gradient: 'CSS Gradyan Oluşturucu' }[post.category];
  const ctaLabel = tr ? `${trTool} aracını aç` : `Open the ${toolLink.label}`;
  const switchHtml = post.translation
    ? `<p style="margin:0 0 16px"><a href="/blog/${post.translation}" hreflang="${tr ? 'en' : 'tr'}" lang="${tr ? 'en' : 'tr'}" style="color:#7c3aed">${tr ? 'Read in English' : 'Türkçe oku'}</a></p>`
    : '';

  const dateStr = new Date(`${post.date}T00:00:00Z`).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

  const faqHtml =
    post.faq && post.faq.length
      ? `<section style="margin-top:40px">
    <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:16px;color:#1a1a1a">${tr ? 'Sık Sorulan Sorular' : 'Frequently Asked Questions'}</h2>
    ${post.faq
      .map(
        (f) =>
          `<div style="margin-bottom:20px"><h3 style="font-weight:600;margin-bottom:6px;color:#1a1a1a">${esc(
            f.q,
          )}</h3><p style="color:#555;line-height:1.7">${esc(f.a)}</p></div>`,
      )
      .join('')}
  </section>`
      : '';

  const updated = post.updatedAt && post.updatedAt !== post.date ? post.updatedAt : null;
  const updatedStr = updated
    ? new Date(`${updated}T00:00:00Z`).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
    : null;

  return `
<main style="max-width:820px;margin:0 auto;padding:48px 24px;font-family:Arial,Helvetica,sans-serif;color:#1a1a1a">
  <article>
  <header>
  <p style="font-size:0.8rem;color:#7c3aed;font-weight:600;margin:0 0 6px">${tr ? 'Rehber' : catLabel}</p>
  <h1 style="font-size:2.1rem;font-weight:700;line-height:1.2;margin-bottom:12px">${esc(post.title)}</h1>
  <p style="font-size:1.1rem;color:#555;margin-bottom:8px">${esc(post.description)}</p>
  <p style="font-size:0.85rem;color:#999;margin-bottom:32px">${tr ? 'Yayın tarihi:' : 'Published'} <time datetime="${post.date}">${dateStr}</time>${
    updatedStr ? ` · Updated <time datetime="${updated}">${updatedStr}</time>` : ''
  } · ${esc(post.readTime)} ${tr ? 'okuma · TooStamply' : 'read · By TooStamply'}</p>
  ${switchHtml}
  </header>
  <p style="margin-bottom:32px"><a href="${toolLink.to}" style="display:inline-block;background:#7c3aed;color:#fff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:600">${ctaLabel} →</a></p>
${renderMarkdown(post.content)}
  ${faqHtml}
  <p style="margin-top:40px"><a href="${toolLink.to}" style="display:inline-block;background:#7c3aed;color:#fff;padding:10px 24px;border-radius:9999px;text-decoration:none;font-weight:600">${ctaLabel} →</a></p>
  </article>
</main>`;
}
