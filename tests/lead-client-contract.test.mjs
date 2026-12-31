import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { createHandler } from '../api/lead.js';

// Bundle the actual browser client; no copies of its transport or validation logic.
const root = fileURLToPath(new URL('../', import.meta.url));
let instance = 0;
async function loadClient(privateReview = false) {
  const { outputFiles } = await build({
    entryPoints: [root + 'src/api/api.js'], bundle: true, write: false,
    platform: 'browser', format: 'esm', logLevel: 'silent',
    define: { 'import.meta.env': JSON.stringify({ VITE_PRIVATE_REVIEW: privateReview ? '1' : '0' }) },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}#client-${++instance}`);
}

function fixture(t, { failInsert = false, failMail = false, preview = false } = {}) {
  const rows = [], messages = [], requests = [];
  const db = {
    countSince: async () => ({ count: rows.length }),
    getByKey: async key => ({ data: rows.find(row => row.idempotency_key === key) || null }),
    findRecentDuplicate: async query => ({ data: rows.find(row => row.nombre === query.nombre && row.telefono === query.telefono && row.servicio_interes === query.servicio_interes) || null }),
    insert: async row => {
      if (failInsert) return { error: { code: 'offline' } };
      const saved = { ...row, id: `mock-${rows.length + 1}`, created_at: new Date().toISOString() };
      rows.push(saved);
      return { data: saved };
    },
    update: async (id, patch) => { Object.assign(rows.find(row => row.id === id), patch); return {}; },
  };
  const mailer = { send: async message => { messages.push(message); return failMail ? { ok: false } : { ok: true, via: 'mock', id: 'mock-mail' }; } };
  const handler = createHandler({ db, mailer, env: { VERCEL: '1', VERCEL_ENV: preview ? 'preview' : 'production' } });
  const serverFetch = async (url, options) => {
    assert.equal(url, '/api/lead', 'Test cannot call an external endpoint');
    requests.push({ ...options, body: JSON.parse(options.body) });
    const res = { code: 200, body: null, setHeader() {}, status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } };
    await handler({ method: options.method, headers: { origin: 'https://alarmasenbarcelona.com', 'x-vercel-forwarded-for': '192.0.2.10', 'content-type': options.headers['Content-Type'] }, body: JSON.parse(options.body) }, res);
    return { ok: res.code >= 200 && res.code < 300, status: res.code, json: async () => res.body };
  };
  t.mock.method(globalThis, 'fetch', serverFetch);
  return { rows, messages, requests, serverFetch };
}

const lead = (extra = {}) => ({ nombre: 'Solicitud simulada', telefono: '600123456', email: 'nadie@example.invalid', zona: 'Barcelona', servicio_interes: 'Cámaras', tipo_cliente: 'hogar', mensaje: 'Prueba sin envío real', origen: 'formulario_web', ...extra });

test('browser API → real handler: stored success, optional email and retry create one row and one notification', async t => {
  const { LeadAPI, getLeadNotice } = await loadClient();
  const fixtureState = fixture(t);
  const first = await LeadAPI.create(lead({ email: '' }));
  const retry = await LeadAPI.create(lead({ email: '' }));
  assert.equal(first.saved, true);
  assert.equal(first.notification, 'sent');
  assert.equal(first.confirmation, 'skipped');
  assert.equal(getLeadNotice(first), '');
  assert.equal(retry.duplicate, true);
  assert.equal(retry.id, first.id);
  assert.equal(fixtureState.rows.length, 1);
  assert.equal(fixtureState.messages.length, 1);
  assert.equal(fixtureState.requests[0].body.idempotency_key, fixtureState.requests[1].body.idempotency_key);
});

test('lost response after persistence: retry recovers the saved lead without another email', async t => {
  const { LeadAPI } = await loadClient();
  const state = fixture(t);
  let loseResponse = true;
  t.mock.method(globalThis, 'fetch', async (...args) => {
    const result = await state.serverFetch(...args);
    if (loseResponse) { loseResponse = false; throw new TypeError('Simulated connection loss'); }
    return result;
  });
  await assert.rejects(LeadAPI.create(lead()), error => error.kind === 'network');
  const recovered = await LeadAPI.create(lead());
  assert.equal(recovered.saved, true);
  assert.equal(recovered.duplicate, true);
  assert.equal(state.rows.length, 1);
  assert.equal(state.messages.length, 1);
});

test('saved but unnotified is distinguished from email-only degraded delivery', async t => {
  for (const flags of [{ failMail: true }, { failInsert: true }]) {
    const { LeadAPI, getLeadNotice } = await loadClient();
    fixture(t, flags);
    const result = await LeadAPI.create(lead());
    if (flags.failMail) {
      assert.equal(result.saved, true);
      assert.equal(result.notification, 'failed');
      assert.match(getLeadNotice(result), /guardada.*todavía no está confirmado/);
    } else {
      assert.equal(result.saved, false);
      assert.equal(result.degraded, true);
      assert.match(getLeadNotice(result), /no hemos podido registrar/);
    }
  }
});

test('validation failure and total delivery failure never become a success', async t => {
  const { LeadAPI } = await loadClient();
  const invalid = fixture(t);
  await assert.rejects(LeadAPI.create(lead({ telefono: '123' })), error => error.kind === 'validation');
  assert.equal(invalid.rows.length, 0);
  assert.equal(invalid.messages.length, 0);
  fixture(t, { failInsert: true, failMail: true });
  await assert.rejects(LeadAPI.create(lead()), error => error.kind === 'server' && error.status === 500);
});

test('non-JSON responses fail closed; an abort is an unconfirmed network result', async t => {
  const { LeadAPI, LEAD_REQUEST_TIMEOUT_MS } = await loadClient();
  t.mock.method(globalThis, 'fetch', async () => ({ ok: true, status: 200, json: async () => { throw new SyntaxError('Not JSON'); } }));
  await assert.rejects(LeadAPI.create(lead()), error => error.kind === 'server');
  let submittedSignal;
  t.mock.method(globalThis, 'fetch', async (_url, options) => {
    submittedSignal = options.signal;
    return new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true }));
  });
  t.mock.method(globalThis, 'setTimeout', (callback, delay) => {
    assert.equal(delay, LEAD_REQUEST_TIMEOUT_MS);
    queueMicrotask(callback);
    return 0;
  });
  await assert.rejects(LeadAPI.create(lead()), error => error.kind === 'network' && error.timedOut === true);
  assert.equal(submittedSignal.aborted, true);
});

test('private review client and Vercel preview do not submit real leads', async t => {
  const privateClient = await loadClient(true);
  const state = fixture(t, { preview: true });
  await assert.rejects(privateClient.LeadAPI.create(lead()), error => error.kind === 'validation');
  assert.equal(state.requests.length, 0);
  const publicClient = await loadClient(false);
  await assert.rejects(publicClient.LeadAPI.create(lead()), error => error.kind === 'server' && error.status === 403);
  assert.equal(state.rows.length, 0);
  assert.equal(state.messages.length, 0);
});
