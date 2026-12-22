// Cloudflare Pages Function: POST /api/lead
// Validates the lead, rejects obvious spam, optionally checks Turnstile, then forwards it
// to a CRM-style webhook (HubSpot / Zapier / n8n). Without CRM_WEBHOOK_URL it only logs.
interface Env { CRM_WEBHOOK_URL?: string; TURNSTILE_SECRET?: string }

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...headers } });

const MAX_BODY = 16 * 1024;
const LIMITS: Record<string, number> = { first_name: 60, last_name: 60, email: 254, company: 120, phone: 24, message: 1000, interest: 80, resource: 120, type: 20, page: 200 };
const TYPES = new Set(["demo", "trial", "contact", "quote", "resource", "newsletter"]);

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v: string) => /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7 && v.replace(/\D/g, "").length <= 15;
// strings only, control characters removed, whitespace collapsed (newlines kept in messages)
const clean = (v: unknown, keepLines = false) => {
  if (typeof v !== "string") return "";
  const t = v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  return (keepLines ? t.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : t.replace(/\s+/g, " ")).trim();
};

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  if (!(request.headers.get("content-type") || "").includes("application/json")) return json({ ok: false, error: "unsupported_type" }, 415);
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY) return json({ ok: false, error: "too_large" }, 413);

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return json({ ok: false, error: "too_large" }, 413);
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("shape");
    body = parsed as Record<string, unknown>;
  } catch { return json({ ok: false, error: "bad_json" }, 400); }

  if (body.website) return json({ ok: true }); // honeypot: pretend success

  const f: Record<string, string> = {};
  for (const k of Object.keys(LIMITS)) f[k] = clean(body[k], k === "message");
  const fields: Record<string, string> = {};
  for (const k of Object.keys(LIMITS)) if (f[k].length > LIMITS[k]) fields[k] = `Keep this under ${LIMITS[k]} characters`;
  if (!f.first_name) fields.first_name = "Enter your first name";
  else if (!/\p{L}/u.test(f.first_name)) fields.first_name = "Enter a valid first name";
  if (!f.email) fields.email = "Enter your work email";
  else if (!emailOk(f.email)) fields.email = "Enter a valid email address, for example you@company.com";
  if (f.phone && !phoneOk(f.phone)) fields.phone = "Enter a phone number with 7 to 15 digits";
  if (f.type && !TYPES.has(f.type)) fields.type = "Unknown form";
  if (Object.keys(fields).length) return json({ ok: false, error: "invalid", fields }, 422);

  const fill = Number(body.fill_ms);
  if (!Number.isFinite(fill) || fill < 1500) return json({ ok: false, error: "too_fast" }, 429, { "retry-after": "2" });

  if (env.TURNSTILE_SECRET && body["cf-turnstile-response"]) {
    let ok = false;
    try {
      const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(body["cf-turnstile-response"]) }),
        signal: AbortSignal.timeout(5000),
      });
      ok = !!((await check.json()) as { success?: boolean }).success;
    } catch { return json({ ok: false, error: "captcha_unavailable" }, 503); }
    if (!ok) return json({ ok: false, error: "captcha" }, 403);
  }

  const lead = {
    received_at: new Date().toISOString(),
    type: f.type, first_name: f.first_name, last_name: f.last_name, email: f.email, company: f.company,
    phone: f.phone, message: f.message, interest: f.interest, resource: f.resource, work_email: body.work_email === true,
    page: f.page, landing_page: body.landing_page, referrer: body.referrer,
    first_touch: body.first_touch, last_touch: body.last_touch, consent: body.consent,
  };

  if (env.CRM_WEBHOOK_URL) {
    try {
      const res = await fetch(env.CRM_WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead), signal: AbortSignal.timeout(8000) });
      if (!res.ok) return json({ ok: false, error: "crm" }, 502);
    } catch { return json({ ok: false, error: "crm_unreachable" }, 504); }
  } else {
    console.log("lead", JSON.stringify(lead));
  }
  return json({ ok: true });
};

// any other method gets a clear JSON answer instead of an HTML error page
export const onRequest = async () => json({ ok: false, error: "method_not_allowed" }, 405, { allow: "POST" });
