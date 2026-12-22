import { isIP } from 'node:net';

const fields = new Map(Object.entries({
  nombre: 120, telefono: 40, email: 200, tipo_cliente: 40, zona: 120,
  servicio_interes: 200, mensaje: 4000, urgencia: 24, origen: 32,
  source_page: 2048, idempotency_key: 100, estado: 20, website: 0,
}));

// Burst protection per warm runtime. Also enforce a shared counter before admitting traffic.
export function createGuard({ now = Date.now, sourceMax = 8, totalMax = 60 } = {}) {
  let total = 0, reset = 0;
  const clients = new Map();
  return function check(req, env) {
    const h = req.headers || {};
    const allowed = new Set(['https://alarmasenbarcelona.com', 'https://www.alarmasenbarcelona.com']);
    if (!env.VERCEL && env.NODE_ENV !== 'production') {
      allowed.add('http://localhost:5173');
      allowed.add('http://127.0.0.1:5173');
    }
    if (!allowed.has(h.origin) || h['sec-fetch-site'] === 'cross-site') return 403;
    const ip = env.VERCEL ? h['x-vercel-forwarded-for'] : req.socket?.remoteAddress;
    if (typeof ip !== "string" || !isIP(ip)) return 403;
    const time = now();
    if (time >= reset) { reset = time + 60000; total = 0; clients.clear(); }
    const used = clients.get(ip) || 0;
    if (used >= sourceMax || total >= totalMax) return 429;
    clients.set(ip, used + 1);
    total++;
    if (!/^application\/json(?:\s*;|$)/i.test(h['content-type'] || '')) return 415;
    const b = req.body;
    if (!b || typeof b !== 'object' || Array.isArray(b)) return 400;
    if (Buffer.byteLength(JSON.stringify(b)) > 16384) return 413;
    for (const [k,v] of Object.entries(b)) {
      if (!fields.has(k) || typeof v !== 'string' || v.length > fields.get(k)) return 400;
      if (k !== 'mensaje' && /[\x00-\x1f\x7f\u2028\u2029]/.test(v)) return 400;
    }
    if (b.email && /[,;<>]/.test(b.email)) return 400;
    if (b.idempotency_key && !/^[\w-]{8,100}$/.test(b.idempotency_key)) return 400;
    return 0;
  };
}
