import { createGuard } from './_lib/lead-guard.js';
import { createSupabaseDb } from './_lib/db.js';
import { createMailer } from './_lib/mailer.js';
import { createLeadService } from './_lib/leads-core.js';

// alarmasenbarcelona.com — las notificaciones van a tcnpremium@gmail.com.
// NO usar notificaciones@tsoapp.es (es de otro proyecto, TSO Software).
// Toda la lógica vive en _lib/leads-core.js (testeable sin red).

export function createHandler({ db, mailer, service, env = process.env }) {
  const check = createGuard();
  const svc = service || createLeadService({ db, mailer });
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'OPTIONS') return res.status(200).end();

    // Liveness only. No provider details.
    if (req.method === 'GET') {
      return res.status(200).json({ ok: true });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    try {
      let blocked = check(req, env);
      if (env.VERCEL_ENV === 'preview') blocked = 403;
      if (!blocked && !service) {
        const quota = await db.countSince(new Date(Date.now() - 60000).toISOString());
        if (quota.error || !Number.isInteger(quota.count)) blocked = 503;
        else if (quota.count >= 60) blocked = 429;
      }
      if (blocked) {
        console.warn('lead.rejected', blocked);
        if (blocked === 429) res.setHeader('Retry-After','60');
        return res.status(blocked).json({ success: false, saved: false, error: 'Revisa el formulario o llama al 638 10 99 47.' });
      }
      const { status, body } = await svc.submit(req.body);
      return res.status(status).json(body);
    } catch (error) {
      console.error('lead.internal');
      return res.status(500).json({ success: false, saved: false, error: 'Error interno. Inténtalo de nuevo o llámanos al 638 10 99 47.' });
    }
  };
}

const db = createSupabaseDb();
const mailer = createMailer();
export default createHandler({ db, mailer });
