// Worker data-lms-ai: chỉ gọi được qua service binding từ Pages (không có URL công khai).
// Chạy cố định ở Mỹ (placement trong wrangler.toml) để Claude API không chặn theo vùng.
// Ngoài ra giữ secret GITHUB_TOKEN cho ô góp ý (/github/issues...), để token không phải đặt ở Pages.
import { callClaude } from '../../shared/claude';

type Env = { GITHUB_TOKEN?: string };
const REPO = 'hoang200175/Data-LMS';
// Chỉ cho phép đúng các đường dẫn issue mà ô góp ý cần.
const ALLOWED = /^\/issues(\/\d+(\/comments)?)?$/;

async function github(request: Request, url: URL, env: Env): Promise<Response> {
  if (!env.GITHUB_TOKEN) return Response.json({ error: 'no-token' }, { status: 503 });
  const path = url.pathname.slice('/github'.length);
  if (!ALLOWED.test(path)) return Response.json({ error: 'Not found' }, { status: 404 });
  if (!['GET', 'POST', 'PATCH'].includes(request.method)) return Response.json({ error: 'Method' }, { status: 405 });
  const body = request.method === 'GET' ? undefined : await request.text();
  return fetch(`https://api.github.com/repos/${REPO}${path}${url.search}`, {
    method: request.method,
    body,
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: 'application/vnd.github+json',
      'user-agent': 'data-lms-gop-y',
      'x-github-api-version': '2022-11-28',
      ...(body ? { 'content-type': 'application/json' } : {}),
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/github/')) return github(request, url, env);
    if (request.method !== 'POST') return new Response('Not found', { status: 404 });
    const key = request.headers.get('x-anthropic-key');
    if (!key) return Response.json({ error: 'Thiếu khoá.' }, { status: 400 });
    const { model, prompt } = (await request.json()) as { model: string; prompt: string };
    const out = await callClaude(key, model, prompt);
    return Response.json(out.body, { status: out.status });
  },
};
