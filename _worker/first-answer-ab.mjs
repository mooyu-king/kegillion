const ORIGIN = 'https://kegillion.games';
const ENDPOINT = '/api/ab/first-answer';
const BROWSER_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const UPSERT = `
  INSERT INTO first_answer_ab (browser_id, variant, flags) VALUES (?, ?, ?)
  ON CONFLICT (browser_id) DO UPDATE SET
    flags = first_answer_ab.flags | excluded.flags,
    updated_at = datetime('now')
  WHERE (first_answer_ab.flags | excluded.flags) <> first_answer_ab.flags
`;

function response(status, extra = {}) {
  return new Response(null, { status, headers: { 'cache-control': 'no-store', ...extra } });
}

async function readEvent(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let body = '';
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(body + decoder.decode());
      bytes += value.byteLength;
      if (bytes > 192) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
  } catch {
    return null;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== ENDPOINT) return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return response(405, { allow: 'POST' });
    if (url.origin !== ORIGIN || request.headers.get('origin') !== ORIGIN) return response(403);
    if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return response(415);

    const event = await readEvent(request);
    if (!event || typeof event.id !== 'string' || !BROWSER_ID.test(event.id)
        || !Number.isInteger(event.flags) || event.flags < 0 || event.flags > 7) return response(400);
    const variant = parseInt(event.id.at(-1), 16) % 2 === 0 ? 'A' : 'B';
    try {
      await env.FIRST_ANSWER_AB.prepare(UPSERT).bind(event.id, variant, event.flags).run();
      return response(204);
    } catch {
      return response(503);
    }
  },
};
