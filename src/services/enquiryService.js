/**
 * Enquiry submissions (contact, callback, appointment).
 * If VITE_API_BASE_URL is set, payloads are POSTed to `${base}/enquiries`.
 * Otherwise the request is simulated so the UI can be reviewed without a backend.
 */
const API_BASE = import.meta.env.VITE_API_BASE_URL;

const reference = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;

async function submit(type, payload) {
  if (API_BASE) {
    const res = await fetch(`${API_BASE.replace(/\/$/, '')}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, ...payload, submittedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`Enquiry failed with status ${res.status}`);
    return res.json();
  }
  await new Promise((resolve) => setTimeout(resolve, 800));
  if (import.meta.env.DEV) console.info(`[enquiry:${type}] simulated submission`, payload);
  return { ok: true, reference: reference(type.slice(0, 3).toUpperCase()) };
}

export const submitContact = (data) => submit('contact', data);
export const submitCallback = (data) => submit('callback', data);
export const submitAppointment = (data) => submit('appointment', data);
