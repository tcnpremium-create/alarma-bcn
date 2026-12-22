import { timingSafeEqual } from 'node:crypto';

function matchesBearer(req, expected) {
  const header = req.headers?.authorization;
  if (!expected || typeof header !== 'string' || !header.startsWith('Bearer ')) return false;
  const a = Buffer.from(header.slice(7));
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function isAdmin(req, env = process.env) {
  if (!env.ADMIN_TOKEN) return { ok: false, status: 503, error: 'ADMIN_TOKEN no está configurada en el servidor' };
  if (!matchesBearer(req, env.ADMIN_TOKEN)) return { ok: false, status: 401, error: 'No autorizado' };
  return { ok: true };
}

/** Los cron de Vercel envían Authorization: Bearer $CRON_SECRET si esa variable existe. */
export function isCronOrAdmin(req, env = process.env) {
  if (matchesBearer(req, env.CRON_SECRET)) {
    return { ok: true, via: 'cron' };
  }
  if (isAdmin(req, env).ok) return { ok: true, via: 'admin' };
  return { ok: false, status: 401, error: 'No autorizado' };
}
