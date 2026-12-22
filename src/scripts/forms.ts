/** Custom field validation: inline messages, aria wiring, live clearing. No browser bubbles. */
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v: string) => /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7 && v.replace(/\D/g, "").length <= 15;
type Ctl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const labelText = (f: Ctl) => {
  const id = f.id.replace(/-native$/, "");
  const l = id ? document.querySelector(`label[for="${id}"]`) : null;
  return (l?.textContent || f.getAttribute("aria-label") || "this field").replace(/\*/g, "").trim();
};

/** The element the user sees and focuses (a custom select shows a button, not the hidden native control). */
const visible = (f: Ctl): HTMLElement => (f instanceof HTMLSelectElement && f.closest(".select") ? (f.closest(".select")!.querySelector(".select-btn") as HTMLElement) : f);

function messageFor(f: Ctl): string {
  const v = f.value.trim();
  if (f.hasAttribute("data-req") && !v) {
    if (f instanceof HTMLSelectElement) return "Choose an option";
    return `Enter your ${labelText(f).toLowerCase()}`;
  }
  if (v && f instanceof HTMLInputElement && f.type === "email" && !emailOk(v)) return "Enter a valid email address, for example you@company.com";
  if (v && f instanceof HTMLInputElement && f.type === "tel" && !phoneOk(v)) return "Enter a phone number with 7 to 15 digits, for example +1 415 555 0100";
  if (v && f instanceof HTMLInputElement && f.name.endsWith("name") && !/\p{L}/u.test(v)) return `Enter a valid ${labelText(f).toLowerCase()}`;
  return "";
}

function errorEl(f: Ctl): HTMLElement {
  const host = f.closest(".select") || f;
  const key = (f.id || f.name).replace(/-native$/, "");
  let el = document.getElementById(`${key}-err`);
  if (!el) {
    el = document.createElement("p");
    el.id = `${key}-err`; el.className = "field-error"; el.hidden = true;
    host.insertAdjacentElement("afterend", el);
  }
  return el;
}

export function showError(f: Ctl, msg: string) {
  const ctl = visible(f), el = errorEl(f);
  el.textContent = msg; el.hidden = !msg;
  if (msg) { ctl.setAttribute("aria-invalid", "true"); ctl.setAttribute("aria-describedby", el.id); }
  else { ctl.removeAttribute("aria-invalid"); ctl.removeAttribute("aria-describedby"); }
}

export function validate(scope: ParentNode): { count: number; first: HTMLElement | null } {
  let count = 0, first: HTMLElement | null = null;
  scope.querySelectorAll<Ctl>("[data-req], input[type=tel], input[name$=name]").forEach((f) => {
    if (f.closest("[hidden]")) return;
    const m = messageFor(f); showError(f, m);
    if (m) { count++; first ||= visible(f); }
  });
  return { count, first };
}

/** Validate a field once the user leaves it, and clear the message as soon as it is fixed. */
export function wireLive(form: HTMLElement) {
  const touched = new WeakSet<Element>();
  form.addEventListener("focusout", (e) => { const f = e.target as Ctl; if (f.matches?.("[data-req], input[type=tel], input[name$=name]")) { touched.add(f); showError(f, messageFor(f)); } });
  form.addEventListener("input", (e) => { const f = e.target as Ctl; if (f.matches?.("[data-req], input[type=tel], input[name$=name]") && (touched.has(f) || f.getAttribute("aria-invalid") === "true")) showError(f, messageFor(f)); });
  form.addEventListener("change", (e) => { const f = e.target as Ctl; if (f.matches?.("select[data-req]")) showError(f, messageFor(f)); });
}

export const summary = (n: number) => (n === 1 ? "One detail needs your attention." : `${n} details need your attention.`);
