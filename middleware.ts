import { next, rewrite } from '@vercel/edge';

export const config = {
  matcher: [
    '/',
    '/qr',
    '/qr-scanner',
    '/signatures',
    '/colors',
    '/invoice',
    '/gradients',
    '/palette',
    '/gradient'
  ]
};

const routeToMarkdown: Record<string, string> = {
  '/': '/llms-full.txt',
  '/qr': '/.well-known/agent-skills/qr-generator/SKILL.md',
  '/qr-scanner': '/.well-known/agent-skills/qr-scanner/SKILL.md',
  '/signatures': '/.well-known/agent-skills/email-signature/SKILL.md',
  '/colors': '/.well-known/agent-skills/color-palette/SKILL.md',
  '/palette': '/.well-known/agent-skills/color-palette/SKILL.md',
  '/invoice': '/.well-known/agent-skills/invoice/SKILL.md',
  '/gradients': '/.well-known/agent-skills/css-gradient/SKILL.md',
  '/gradient': '/.well-known/agent-skills/css-gradient/SKILL.md'
};

export default function middleware(request: Request) {
  const accept = (request.headers.get('accept') || '').toLowerCase();
  const hasMarkdown = accept.includes('text/markdown');
  const htmlIndex = accept.indexOf('text/html');
  const mdIndex = accept.indexOf('text/markdown');
  const wantsMarkdown =
    hasMarkdown && (htmlIndex === -1 || mdIndex < htmlIndex);

  if (!wantsMarkdown) {
    return next({
      headers: {
        Vary: 'Accept'
      }
    });
  }

  const url = new URL(request.url);
  const target = routeToMarkdown[url.pathname];
  if (!target) {
    return next({ headers: { Vary: 'Accept' } });
  }

  return rewrite(new URL(target, url), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Markdown-Tokens': 'auto',
      Vary: 'Accept'
    }
  });
}
