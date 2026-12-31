import { IS_PRIVATE_REVIEW } from '../lib/privateReview.js';
import { leadSourcePage } from '../lib/leadSource';

// API helper — reemplaza base44.entities completamente

// Mensaje que se muestra cuando la solicitud está guardada pero el aviso al equipo
// por correo no ha salido todavía (se reintenta solo). Solo se usa si notification !== 'sent'.
export const NOTIFICATION_DELAYED_NOTICE =
  "Tu solicitud está guardada, pero el aviso por correo todavía no está confirmado. Si es urgente, llámanos al 638 10 99 47.";

export const EMAIL_ONLY_NOTICE =
  "Hemos enviado el aviso por correo, pero no hemos podido registrar tu solicitud en el sistema. Para confirmarla, llámanos al 638 10 99 47.";

export function getLeadNotice(result) {
  if (!result) return "";
  if (result.saved === false) return EMAIL_ONLY_NOTICE;
  return result.notification === "sent" ? "" : NOTIFICATION_DELAYED_NOTICE;
}

/** true si hay que enseñar el aviso de incidencia (guardada, pero sin aviso confirmado). */
export const needsDelayedNotice = (result) => !!result && result.notification !== "sent";

/**
 * Error al enviar una solicitud. `kind`:
 *  - "validation": el servidor rechazó los datos (message es seguro de mostrar).
 *  - "server": el servidor respondió con error: la solicitud NO se ha guardado.
 *  - "network": no hubo respuesta (sin conexión, corte): puede que NO se haya guardado.
 */
export class LeadError extends Error {
  constructor(kind, message, extra = {}) {
    super(message);
    this.name = "LeadError";
    this.kind = kind;
    Object.assign(this, extra);
  }
}

export const LEAD_REQUEST_TIMEOUT_MS = 20_000;

// Una clave por contenido: reintentar o pulsar dos veces el mismo envío reutiliza la clave
// y el servidor devuelve la solicitud ya guardada en vez de crear otra.
const submissionKeys = new Map();
function keyFor(data) {
  const fingerprint = [data.nombre, data.telefono, data.servicio_interes, data.mensaje].map((v) => String(v ?? "").trim()).join("|");
  if (!submissionKeys.has(fingerprint)) {
    const random = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `k-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    submissionKeys.set(fingerprint, random);
  }
  return submissionKeys.get(fingerprint);
}

const sourcePageForLead = () => {
  if (typeof location === "undefined") return "";
  try {
    return leadSourcePage(location.pathname, typeof window !== "undefined" ? window.sessionStorage : null);
  } catch {
    // Algunos modos privados bloquean incluso la lectura de sessionStorage.
    // La atribución es opcional: nunca debe bloquear el presupuesto.
    return location.pathname;
  }
};

const adminHeaders = () => {
  let token = "";
  try { token = sessionStorage.getItem("ptsec_admin_token") || ""; } catch { /* sin storage */ }
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const LeadAPI = {
  async create(data, { origen } = {}) {
    if (IS_PRIVATE_REVIEW) throw new LeadError("validation", "Revisión privada: envío desactivado.");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), LEAD_REQUEST_TIMEOUT_MS);
    try {
      let res;
      try {
        res = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            ...data,
            origen: origen || data.origen,
            // Un timeout no elimina la clave: el servidor podría haber guardado
            // el lead aunque la respuesta no haya llegado al navegador.
            idempotency_key: keyFor(data),
            source_page: sourcePageForLead(),
          }),
        });
      } catch (err) {
        throw new LeadError("network", "No hemos recibido respuesta del servidor", { cause: err, timedOut: controller.signal.aborted });
      }
      let body = null;
      try { body = await res.json(); } catch (err) {
        if (controller.signal.aborted) {
          throw new LeadError("network", "No hemos recibido la respuesta completa del servidor", { cause: err, timedOut: true });
        }
        // Un cuerpo no JSON nunca se considera un envío confirmado.
      }
      if (res.status === 400) throw new LeadError("validation", body?.error || "Revisa los datos del formulario", { field: body?.field });
      if (!res.ok || !body?.success) throw new LeadError("server", body?.error || "Error del servidor", { status: res.status });
      return body; // { success, saved, id, duplicate, notification: 'sent'|'pending'|'failed', ... }
    } finally {
      clearTimeout(timeout);
    }
  },

  async list() {
    const res = await fetch('/api/leads', { headers: adminHeaders() });
    if (res.status === 401 || res.status === 503) throw new LeadError("auth", res.status === 503 ? "El servidor no tiene ADMIN_TOKEN configurada" : "Token de administración incorrecto");
    if (!res.ok) throw new Error('Error obteniendo leads');
    return res.json();
  },

  async update(id, updates) {
    const res = await fetch(`/api/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...adminHeaders() },
      body: JSON.stringify(updates)
    });
    if (!res.ok) throw new Error('Error actualizando lead');
    return res.json();
  }
};

// Compatibilidad con base44.entities.Lead
export const base44 = {
  entities: {
    Lead: {
      create: LeadAPI.create,
      filter: LeadAPI.list,
      list: LeadAPI.list,
      update: LeadAPI.update,
    },
    LeadChat: {
      // Los leads del chatbot se registran con origen "chatbot" (antes quedaban como formulario web).
      create: ({ nombre, telefono, servicio_interes }) => LeadAPI.create(
        { nombre, telefono, servicio_interes }, { origen: "chatbot" },
      ),
    },
    SecurityTip: {
      list: async () => []
    }
  },
  // No-ops: integraciones (HubSpot, analítica, Google Calendar) del backend
  // base44.io original, que este proyecto ya no usa. Varios componentes
  // (ContactForm, ChatWidget, tracking de HubSpot...) todavía llaman a
  // base44.functions.invoke(...) / base44.analytics.track(...) esperando
  // un fallo silencioso (así lo indican sus propios .catch(() => {})), pero
  // como esas propiedades no existían, el error saltaba antes de llegar al
  // .catch y rompía el envío del formulario. Con estos no-ops, esas llamadas
  // vuelven a fallar en silencio tal y como estaba previsto, sin bloquear
  // el flujo real (creación del lead vía LeadAPI, que sí funciona).
  functions: {
    // Parámetros declarados aunque no se usen: los llamadores pasan
    // (nombre, payload) y sin ellos TypeScript marca 'Expected 0 arguments'.
    invoke: async (_functionName, _payload) => null,
  },
  analytics: {
    track: (_event) => {},
  },
};
