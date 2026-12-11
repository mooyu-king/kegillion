const STORAGE_KEY = 'kegillion-first-answer-ab-v1';
const ENDPOINT = '/api/ab/first-answer';
const BROWSER_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const ELIGIBLE_PATHS = ['/play/', '/play/index.html'];

export const FIRST_ANSWER = 1;
export const ROUND_COMPLETE = 2;
export const FIRST_TIMEOUT = 4;

export function createFirstAnswerExperiment(page, {
  storage = () => globalThis.localStorage,
  newId = () => globalThis.crypto.randomUUID(),
  send = (url, options) => globalThis.fetch(url, options),
} = {}) {
  const url = new URL(page);
  const override = url.searchParams.get('ab_preview');
  const preview = ELIGIBLE_PATHS.includes(url.pathname) && ['A', 'B'].includes(override) ? override : null;
  const enabled = url.origin === 'https://kegillion.games' && ELIGIBLE_PATHS.includes(url.pathname)
    && !url.searchParams.has('ab_preview');
  let sending = false;

  function read() {
    try {
      const saved = JSON.parse(storage().getItem(STORAGE_KEY));
      if (saved && BROWSER_ID.test(saved.id) && Number.isInteger(saved.startedAt)
          && Number.isInteger(saved.flags) && saved.flags >= 0 && saved.flags <= 7) return saved;
    } catch {}
    return null;
  }

  function write(record) {
    try {
      storage().setItem(STORAGE_KEY, JSON.stringify(record));
      return true;
    } catch {
      return false;
    }
  }

  async function flush() {
    if (!enabled || sending) return;
    const record = read();
    if (!record || record.ack === record.flags) return;
    sending = true;
    let acknowledged = false;
    try {
      const reply = await send(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: record.id, flags: record.flags }),
        keepalive: true,
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      });
      if (reply.status === 204) {
        const current = read();
        if (current?.id === record.id) {
          acknowledged = write({ ...current, ack: (current.ack ?? 0) | record.flags });
        }
      }
    } catch {
      // 进度保存在浏览器，后续事件、重新访问或网络恢复时再提交。
    } finally {
      sending = false;
    }
    if (acknowledged) void flush();
  }

  function show(run) {
    if (run.settings.session !== 'daily' || run.index !== 0
        || run.phase !== 'question' || run.deadline <= Date.now()) return null;
    if (preview) return preview;
    if (!enabled || run.replay) return null;
    let record = read();
    if (!record) {
      try {
        record = { id: newId(), startedAt: run.startedAt, flags: 0, ack: null };
      } catch {
        return null;
      }
      if (!BROWSER_ID.test(record.id) || !write(record)) return null;
    }
    void flush();
    return parseInt(record.id.at(-1), 16) % 2 === 0 ? 'A' : 'B';
  }

  function record(run, step) {
    if (!enabled || run.settings.session !== 'daily' || run.replay) return;
    const current = read();
    if (!current || current.startedAt !== run.startedAt || (current.flags & step) === step) return;
    if (write({ ...current, flags: current.flags | step })) void flush();
  }

  return { preview, show, record, flush };
}
