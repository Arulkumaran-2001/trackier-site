/**
 * Marketing-technology layer.
 *  - one dataLayer, a small set of named events (GA4-style names)
 *  - first-touch and last-touch campaign tags (utm_*, gclid, fbclid, msclkid) kept for 90 days
 *  - Consent Mode v2 defaults (denied) and a stored choice
 *  - lead forms: validation, spam traps, hidden attribution fields, JSON post to /api/lead
 *  - add ?debug=1 to any URL to watch the events arrive in a floating panel
 */
type Json = Record<string, unknown>;
declare global {
  interface Window { dataLayer: Json[]; gtag: (...a: unknown[]) => void; __gtmId?: string }
}

const w = window;
w.dataLayer = w.dataLayer || [];
w.gtag = function () { w.dataLayer.push(arguments as unknown as Json); };

const KEY_CONSENT = "trk_consent_v1";
const KEY_FIRST = "trk_first_touch";
const KEY_LAST = "trk_last_touch";
const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "msclkid"];
const debug = new URLSearchParams(location.search).has("debug");

const read = <T>(k: string): T | null => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };

/* ---------- events ---------- */
let panel: HTMLElement | null = null;
export function track(event: string, params: Json = {}) {
  const payload = { event, page_path: location.pathname, ...params };
  w.dataLayer.push(payload);
  if (debug) {
    if (!panel) {
      panel = document.createElement("div");
      panel.setAttribute("style", "position:fixed;z-index:99999;right:12px;bottom:12px;width:340px;max-height:46vh;overflow:auto;background:#050a2c;color:#c6e2ff;font:12px/1.5 ui-monospace,monospace;padding:10px 12px;border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,.4)");
      panel.innerHTML = "<b style='color:#ffd43f'>dataLayer</b><div id='dl'></div>";
      document.body.append(panel);
    }
    const row = document.createElement("div");
    row.style.cssText = "border-top:1px solid #ffffff22;padding:4px 0;word-break:break-all";
    row.textContent = JSON.stringify(payload);
    panel.querySelector("#dl")!.prepend(row);
  }
}

/* ---------- campaign tags ---------- */
function captureAttribution() {
  const q = new URLSearchParams(location.search);
  const found: Record<string, string> = {};
  TAGS.forEach((t) => { const v = q.get(t); if (v) found[t] = v.slice(0, 200); });
  const now = Date.now();
  const stale = (x: { at: number } | null) => !x || now - x.at > 90 * 864e5;
  const first = read<{ at: number; tags: Record<string, string>; landing: string; referrer: string }>(KEY_FIRST);
  if (stale(first)) write(KEY_FIRST, { at: now, tags: found, landing: location.pathname, referrer: document.referrer });
  if (Object.keys(found).length) write(KEY_LAST, { at: now, tags: found });
}

function attribution() {
  const first = read<{ tags: Record<string, string>; landing: string; referrer: string }>(KEY_FIRST);
  const last = read<{ tags: Record<string, string> }>(KEY_LAST);
  return {
    first_touch: first?.tags ?? {}, last_touch: last?.tags ?? first?.tags ?? {},
    landing_page: first?.landing ?? location.pathname, referrer: first?.referrer || document.referrer || "",
  };
}

/* ---------- consent (Consent Mode v2) ---------- */
type Consent = { analytics: boolean; marketing: boolean };
function applyConsent(c: Consent) {
  w.gtag("consent", "update", {
    analytics_storage: c.analytics ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
  });
  track("consent_update", { analytics: c.analytics, marketing: c.marketing });
}

function setupConsent() {
  w.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", wait_for_update: 500 });
  const saved = read<Consent>(KEY_CONSENT);
  const bar = document.getElementById("consent");
  if (saved) { applyConsent(saved); return; }
  if (!bar) return;
  bar.hidden = false;
  const choose = (c: Consent) => { write(KEY_CONSENT, c); applyConsent(c); bar.hidden = true; };
  bar.querySelector("[data-consent=all]")?.addEventListener("click", () => choose({ analytics: true, marketing: true }));
  bar.querySelector("[data-consent=none]")?.addEventListener("click", () => choose({ analytics: false, marketing: false }));
  bar.querySelector("[data-consent=save]")?.addEventListener("click", () => {
    const get = (n: string) => (bar.querySelector(`[name=${n}]`) as HTMLInputElement | null)?.checked ?? false;
    choose({ analytics: get("analytics"), marketing: get("marketing") });
  });
}
document.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("[data-open-consent]")) { localStorage.removeItem(KEY_CONSENT); const b = document.getElementById("consent"); if (b) b.hidden = false; }
});

/* ---------- tag manager (only when an id is provided) ---------- */
function loadGtm() {
  const id = document.documentElement.dataset.gtm;
  if (!id) return;
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true; s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.append(s);
}

/* ---------- behaviour events ---------- */
function setupEvents() {
  track("page_view", { page_title: document.title, ...attribution() });

  document.addEventListener("click", (e) => {
    const el = (e.target as HTMLElement).closest("a,button") as HTMLElement | null;
    if (!el) return;
    const cta = el.dataset.cta;
    if (cta) track("cta_click", { cta_id: cta, cta_text: el.textContent?.trim().slice(0, 60) });
    if (el instanceof HTMLAnchorElement && el.host && el.host !== location.host) track("outbound_click", { link_url: el.href });
  });

  document.querySelectorAll("details[data-faq]").forEach((d) => d.addEventListener("toggle", () => {
    if ((d as HTMLDetailsElement).open) track("faq_open", { question: d.querySelector("summary")?.textContent?.trim().slice(0, 80) });
  }));

  const marks = [25, 50, 75, 100]; const hit = new Set<number>();
  const onScroll = () => {
    const h = document.documentElement; const pct = ((h.scrollTop + innerHeight) / h.scrollHeight) * 100;
    marks.forEach((m) => { if (pct >= m - 1 && !hit.has(m)) { hit.add(m); track("scroll_depth", { percent: m }); } });
  };
  addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- reveal on scroll ---------- */
function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in w)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((list) => list.forEach((i) => { if (i.isIntersecting) { i.target.classList.add("in"); io.unobserve(i.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach((e) => io.observe(e));
}

/* ---------- lead forms ---------- */
import { validate, wireLive, summary, showError } from "./forms";
const freeMail = /@(gmail|yahoo|outlook|hotmail|icloud|proton)\./i;

function setupForms() {
  document.querySelectorAll<HTMLFormElement>("form[data-lead]").forEach((form) => {
    const type = form.dataset.lead || "contact";
    const opened = Date.now(); let started = false;
    wireLive(form);
    form.addEventListener("input", () => { if (!started) { started = true; track("form_start", { form_type: type }); } }, { once: false });

    const btn = form.querySelector<HTMLButtonElement>("button[type=submit]");
    const status = form.querySelector<HTMLElement>("[data-status]");
    let busy = false;
    const say = (msg: string, tone: "error" | "info" = "error") => { if (!status) return; status.textContent = msg; status.setAttribute("role", tone === "error" ? "alert" : "status"); };
    const idle = () => { busy = false; form.removeAttribute("aria-busy"); if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || btn.textContent || "Send"; } };
    if (btn) btn.dataset.label = btn.textContent || "Send";
    // back/forward cache can restore the page with the button stuck on "Sending..."
    addEventListener("pageshow", (ev) => { if ((ev as PageTransitionEvent).persisted) idle(); });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (busy) return;
      const { count, first } = validate(form);
      if (count) { first?.focus(); say(summary(count)); track("form_error", { form_type: type }); return; }
      say("", "info");

      const data = Object.fromEntries([...new FormData(form).entries()].map(([k, v]) => [k, typeof v === "string" ? v.replace(/\s+/g, " ").trim() : ""])) as Record<string, string>;
      if (data.website) return; // honeypot: bots fill the hidden field
      if (!navigator.onLine) { say("You appear to be offline. Check your connection and try again."); track("form_error", { form_type: type, reason: "offline" }); return; }

      busy = true; form.setAttribute("aria-busy", "true");
      if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }
      // the endpoint rejects instant submissions as bots; autofill plus Enter can be that fast
      const wait = 1600 - (Date.now() - opened); if (wait > 0) await new Promise((r) => setTimeout(r, wait));

      const email = String(data.email || "");
      const payload = { type, ...data, work_email: !freeMail.test(email), fill_ms: Date.now() - opened, page: location.pathname, ...attribution(), consent: read<Consent>(KEY_CONSENT) };
      const local = ["localhost", "127.0.0.1"].includes(location.hostname);
      const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 15000);
      try {
        const res = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload), signal: ctl.signal });
        clearTimeout(timer);
        const noRuntime = [404, 405, 501].includes(res.status);
        if (!res.ok && !(local && noRuntime)) {
          let body: { error?: string; fields?: Record<string, string> } = {};
          try { body = await res.json(); } catch { /* not JSON */ }
          const bad = body.fields ? Object.keys(body.fields) : [];
          bad.forEach((k) => { const el = form.querySelector<HTMLInputElement>(`[name="${k}"]`); if (el) showError(el, body.fields![k]); });
          if (bad.length) form.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
          say(res.status === 429 ? "That was a little fast. Please wait a moment and try again."
            : res.status === 413 ? "Your message is too long. Please shorten it and try again."
            : res.status === 422 ? (bad.length ? summary(bad.length) : "Please check your details and try again.")
            : res.status === 403 ? "We could not verify the request. Reload the page and try again."
            : "We could not send your request right now. Please try again in a minute, or email us.");
          track("form_error", { form_type: type, reason: String(res.status) });
          idle(); return;
        }
      } catch (err) {
        clearTimeout(timer);
        // on a local machine there is no function runtime: carry on so the flow can still be reviewed
        if (!local) {
          say((err as Error).name === "AbortError" ? "The request took too long. Please try again." : "We could not reach the server. Check your connection and try again.");
          track("form_error", { form_type: type, reason: "network" });
          idle(); return;
        }
        console.info("[lead] no /api/lead locally, payload:", payload);
      }
      track("generate_lead", { form_type: type, work_email: payload.work_email, value: type === "demo" ? 100 : 40, currency: "USD" });
      location.href = `/thankyou/?type=${encodeURIComponent(type)}`;
    });
  });
}

captureAttribution();
setupConsent();
loadGtm();
setupEvents();
setupReveal();
setupForms();
