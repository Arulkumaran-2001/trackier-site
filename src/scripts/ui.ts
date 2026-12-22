/** Custom UI controls and floating widgets: select, search clear, range fill, back to top, WhatsApp chat. */
import { track } from "./martech";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const chevron = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

/* ---------- select (listbox pattern) ---------- */
const openLists = new Set<() => void>();
function enhanceSelect(sel: HTMLSelectElement) {
  if (sel.dataset.enhanced) return; sel.dataset.enhanced = "1";
  const id = sel.id || "sel-" + Math.random().toString(36).slice(2, 7);
  const label = document.querySelector<HTMLElement>(`label[for="${id}"]`);
  if (label && !label.id) label.id = `${id}-label`;

  const wrap = document.createElement("div"); wrap.className = "select";
  sel.before(wrap); wrap.append(sel);
  sel.id = `${id}-native`; sel.tabIndex = -1; sel.setAttribute("aria-hidden", "true"); sel.classList.add("sr-only");

  const btn = document.createElement("button"); btn.type = "button"; btn.id = id; btn.className = "field select-btn";
  btn.setAttribute("role", "combobox"); btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", `${id}-list`);
  const val = document.createElement("span"); val.className = "select-value truncate"; val.id = `${id}-value`;
  btn.append(val); btn.insertAdjacentHTML("beforeend", chevron);
  btn.setAttribute("aria-labelledby", `${label ? label.id + " " : ""}${val.id}`);

  const list = document.createElement("ul"); list.id = `${id}-list`; list.className = "select-list"; list.setAttribute("role", "listbox"); list.hidden = true; list.tabIndex = -1;
  if (label) list.setAttribute("aria-labelledby", label.id);
  const opts = [...sel.options].map((o, i) => {
    const li = document.createElement("li"); li.id = `${id}-o${i}`; li.className = "select-opt"; li.setAttribute("role", "option"); li.textContent = o.text;
    li.dataset.value = o.value; list.append(li); return li;
  });
  wrap.append(btn, list);

  let active = Math.max(sel.selectedIndex, 0), buf = "", bufTimer = 0;
  const sync = () => {
    const o = sel.options[sel.selectedIndex];
    val.textContent = o ? o.text : ""; btn.toggleAttribute("data-empty", !o || o.value === "");
    opts.forEach((li, i) => li.setAttribute("aria-selected", String(i === sel.selectedIndex)));
  };
  const setActive = (i: number) => {
    active = Math.min(Math.max(i, 0), opts.length - 1);
    opts.forEach((li, n) => li.toggleAttribute("data-active", n === active));
    btn.setAttribute("aria-activedescendant", opts[active].id); opts[active].scrollIntoView({ block: "nearest" });
  };
  const isOpen = () => !list.hidden;
  const close = (refocus = false) => { if (!isOpen()) return; list.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.removeAttribute("aria-activedescendant"); openLists.delete(closeFn); if (refocus) btn.focus(); };
  const closeFn = () => close();
  const open = () => {
    openLists.forEach((c) => c()); list.hidden = false; delete list.dataset.up;
    const r = list.getBoundingClientRect(), b = btn.getBoundingClientRect();
    if (r.bottom > innerHeight - 8 && b.top > r.height + 16) list.dataset.up = "";
    btn.setAttribute("aria-expanded", "true"); openLists.add(closeFn); setActive(sel.selectedIndex >= 0 ? sel.selectedIndex : 0);
  };
  const choose = (i: number) => {
    if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); }
    sync(); close(true);
  };

  btn.addEventListener("click", () => (isOpen() ? close() : open()));
  btn.addEventListener("keydown", (e) => {
    const k = e.key;
    if (!isOpen()) { if (["ArrowDown", "ArrowUp", "Enter", " "].includes(k)) { e.preventDefault(); open(); } return; }
    if (k === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (k === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (k === "Home") { e.preventDefault(); setActive(0); }
    else if (k === "End") { e.preventDefault(); setActive(opts.length - 1); }
    else if (k === "Enter" || k === " ") { e.preventDefault(); choose(active); }
    else if (k === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (k === "Tab") { choose(active); }
    else if (k.length === 1 && !e.ctrlKey && !e.metaKey) {
      buf += k.toLowerCase(); clearTimeout(bufTimer); bufTimer = window.setTimeout(() => (buf = ""), 600);
      const hit = opts.findIndex((li) => li.textContent!.toLowerCase().startsWith(buf)); if (hit >= 0) setActive(hit);
    }
  });
  list.addEventListener("mousedown", (e) => e.preventDefault());
  list.addEventListener("click", (e) => { const li = (e.target as HTMLElement).closest<HTMLElement>(".select-opt"); if (li) choose(opts.indexOf(li as HTMLLIElement)); });
  list.addEventListener("mousemove", (e) => { const li = (e.target as HTMLElement).closest<HTMLElement>(".select-opt"); if (li) { const i = opts.indexOf(li as HTMLLIElement); if (i !== active) setActive(i); } });
  btn.addEventListener("blur", () => setTimeout(() => { if (isOpen() && !wrap.contains(document.activeElement)) close(); }, 0));
  sel.form?.addEventListener("reset", () => setTimeout(sync));
  sync();
}
document.addEventListener("pointerdown", (e) => { openLists.forEach((c) => { /* close any list the press did not land in */ const t = e.target as HTMLElement; if (!t.closest(".select")) c(); }); });

/* ---------- search field with clear button ---------- */
function enhanceSearch(input: HTMLInputElement) {
  if (input.dataset.enhanced || input.closest("dialog")) return; input.dataset.enhanced = "1";
  const wrap = document.createElement("div"); wrap.className = "field-search"; input.before(wrap); wrap.append(input);
  const b = document.createElement("button"); b.type = "button"; b.className = "field-clear"; b.hidden = !input.value; b.setAttribute("aria-label", "Clear search");
  b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  wrap.append(b);
  input.addEventListener("input", () => (b.hidden = !input.value));
  b.addEventListener("click", () => { input.value = ""; b.hidden = true; input.dispatchEvent(new Event("input", { bubbles: true })); input.focus(); });
  input.addEventListener("keydown", (e) => { if (e.key === "Escape" && input.value) { e.preventDefault(); b.click(); } });
}

/* ---------- range fill ---------- */
function enhanceRange(r: HTMLInputElement) {
  const set = () => r.style.setProperty("--p", ((+r.value - +r.min) / (+r.max - +r.min || 1)) * 100 + "%");
  r.addEventListener("input", set); set();
}

document.querySelectorAll<HTMLSelectElement>("select.field").forEach(enhanceSelect);
document.querySelectorAll<HTMLInputElement>('input[type="search"].field').forEach(enhanceSearch);
document.querySelectorAll<HTMLInputElement>("input.range").forEach(enhanceRange);

/* contact prefill from the chat widget */
const msg = new URLSearchParams(location.search).get("message");
const box = document.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
if (msg && box && !box.value) box.value = msg.slice(0, 500);

/* ---------- widgets ---------- */
const root = document.querySelector<HTMLElement>("[data-widgets]");
if (root) {
  const main = document.getElementById("main"); main?.setAttribute("tabindex", "-1");
  const top = root.querySelector<HTMLButtonElement>("[data-top]")!;
  const ring = top.querySelector<SVGCircleElement>("[data-ring]")!;
  const C = 2 * Math.PI * 21; ring.style.strokeDasharray = String(C);
  let ticking = false, lastY = scrollY, run = 0;
  const chat = root.querySelector<HTMLElement>("[data-wa-panel]")!;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    /* On small screens the buttons step aside while reading downwards and return on the first scroll up */
    const dy = y - lastY; lastY = y;
    run = Math.sign(dy) === Math.sign(run) ? run + dy : dy;
    if (y < 120 || !chat.hidden || root.matches(":focus-within") || run < -12) root.removeAttribute("data-away");
    else if (run > 12) root.setAttribute("data-away", "");
    const show = y > 480; top.toggleAttribute("data-hidden", !show); top.tabIndex = show ? 0 : -1;
    ring.style.strokeDashoffset = String(C * (1 - Math.min(1, y / Math.max(max, 1))));
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
  top.addEventListener("click", () => { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); main?.focus({ preventScroll: true }); track("scroll_to_top"); });

  const panel = root.querySelector<HTMLElement>("[data-wa-panel]")!;
  const launch = root.querySelector<HTMLButtonElement>("[data-wa-open]")!;
  const form = panel.querySelector<HTMLFormElement>("form")!;
  const text = panel.querySelector<HTMLTextAreaElement>("textarea")!;
  const rawNum = (root.dataset.wa || "").replace(/\D/g, "");
  const number = rawNum.length >= 8 && rawNum.length <= 15 ? rawNum : ""; // anything else falls back to the contact form
  const setOpen = (v: boolean, refocus = false) => {
    panel.hidden = !v; launch.setAttribute("aria-expanded", String(v));
    if (v) { text.focus(); track("whatsapp_open"); } else if (refocus) launch.focus();
  };
  launch.addEventListener("click", () => setOpen(panel.hidden === true));
  panel.querySelector("[data-wa-close]")!.addEventListener("click", () => setOpen(false, true));
  panel.querySelectorAll<HTMLButtonElement>("[data-wa-chip]").forEach((c) => c.addEventListener("click", () => { text.value = c.dataset.waChip!; text.dispatchEvent(new Event("input")); text.focus(); panel.querySelector("[data-wa-err]")!.setAttribute("hidden", ""); }));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) setOpen(false, true); });
  document.addEventListener("pointerdown", (e) => { if (!panel.hidden && !root.contains(e.target as Node)) setOpen(false); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = panel.querySelector<HTMLElement>("[data-wa-err]")!;
    const t = text.value.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, 500);
    if (!t) { err.textContent = "Write a message to continue"; err.hidden = false; text.setAttribute("aria-invalid", "true"); text.setAttribute("aria-describedby", "wa-err"); text.value = ""; text.dispatchEvent(new Event("input")); text.focus(); return; }
    err.hidden = true; text.removeAttribute("aria-invalid");
    track("whatsapp_click", { has_number: !!number });
    if (number) {
      const url = `https://wa.me/${number}?text=${encodeURIComponent(t)}`;
      // a blocked pop-up returns null: fall back to opening in this tab so the click is never lost
      const w = window.open(url, "_blank", "noopener");
      if (!w) location.href = url;
      setOpen(false, true);
    } else location.href = `/contact-us/?message=${encodeURIComponent(t)}#form`;
  });
  // like WhatsApp on desktop: Enter sends, Shift+Enter adds a line (touch keyboards keep Enter as a new line)
  text.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && matchMedia("(pointer: fine)").matches) { e.preventDefault(); form.requestSubmit(); } });
  text.addEventListener("input", () => { if (text.value.trim()) { panel.querySelector("[data-wa-err]")!.setAttribute("hidden", ""); text.removeAttribute("aria-invalid"); } });
}

/** Textareas: no manual resize, grow with the text up to a cap, then scroll. Live counter near the limit. */
function enhanceTextarea(t: HTMLTextAreaElement) {
  const max = parseFloat(getComputedStyle(t).maxHeight) || 224;
  const fit = () => { t.style.height = "auto"; const h = Math.min(t.scrollHeight + 2, max); t.style.height = h + "px"; t.style.overflowY = t.scrollHeight + 2 > max ? "auto" : "hidden"; };
  const limit = t.maxLength > 0 ? t.maxLength : 0;
  let count: HTMLElement | null = null;
  if (limit) {
    count = document.createElement("p"); count.className = "field-count"; count.id = (t.id || "ta") + "-count"; count.setAttribute("aria-live", "off");
    count.hidden = true; t.insertAdjacentElement("afterend", count);
    t.setAttribute("aria-describedby", [t.getAttribute("aria-describedby"), count.id].filter(Boolean).join(" "));
  }
  const update = () => {
    fit();
    if (!count) return;
    const n = t.value.length, left = limit - n;
    count.hidden = n < limit * 0.8;
    count.textContent = left <= 0 ? `Limit reached: ${limit} characters` : `${left} characters left`;
    count.toggleAttribute("data-near", left > 0 && n >= limit * 0.8); count.toggleAttribute("data-full", left <= 0);
    count.setAttribute("aria-live", left <= 0 || left === Math.round(limit * 0.2) ? "polite" : "off");
  };
  t.addEventListener("input", update);
  t.addEventListener("paste", () => requestAnimationFrame(update));
  addEventListener("resize", fit);
  (t as HTMLTextAreaElement & { _fit?: () => void })._fit = update;
  update();
}
document.querySelectorAll<HTMLTextAreaElement>("textarea").forEach(enhanceTextarea);

/* Wide tables scroll sideways inside their own box. Fade the edge that still has hidden content. */
document.querySelectorAll<HTMLElement>(".overflow-x-auto").forEach((box) => {
  if (!box.querySelector("table")) return;
  const sync = () => {
    const max = box.scrollWidth - box.clientWidth;
    box.toggleAttribute("data-more-r", max > 2 && box.scrollLeft < max - 2);
    box.toggleAttribute("data-more-l", box.scrollLeft > 2);
  };
  box.addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  sync();
});
