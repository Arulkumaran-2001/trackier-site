/* Visual effects: hero canvas, live dashboard, counters, fraud simulator, platform tour, carousel. All opt-in by data attributes. */
import { track } from "./martech";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

/* run a callback only while an element is on screen and the tab is visible */
function whileVisible(el: Element, start: () => void, stop: () => void) {
  let vis = false;
  const upd = () => (vis && !document.hidden ? start() : stop());
  new IntersectionObserver((e) => { vis = e[0].isIntersecting; upd(); }, { threshold: 0.05 }).observe(el);
  document.addEventListener("visibilitychange", upd);
}

/* ---------- hero canvas: traffic flows from sources into a hub; bad traffic is diverted ---------- */
function heroCanvas() {
  const c = $<HTMLCanvasElement>("[data-hero-canvas]"); if (!c) return;
  const ctx = c.getContext("2d")!; let w = 0, h = 0, dpr = 1, raf = 0;
  type P = { t: number; sp: number; s: number; bad: boolean; off: number };
  let ps: P[] = [];
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  let stacked = false, textBottom = 0;
  /* side by side: flows start down the left edge. Stacked: they start along the top edge and fall to the card */
  const sources = () => Array.from({ length: 7 }, (_, i) => stacked ? { x: w * (0.08 + i * 0.14), y: h * 0.02 } : { x: w * 0.02, y: h * (0.12 + i * 0.12) });
  /* the flows end exactly on the dashboard card: its left edge when side by side, its top edge when stacked */
  const card = $("[data-live]"), copy = $("h1")?.parentElement;
  let textRight = 0;
  const hub = () => {
    const cr = c.getBoundingClientRect(), k = card?.firstElementChild?.getBoundingClientRect(), t = copy?.getBoundingClientRect();
    textRight = t ? t.right - cr.left : 0;
    if (!k) return { x: w * 0.56, y: h * 0.5 };
    stacked = k.left - cr.left < (t ? t.right - cr.left : 0) - 8;
    textBottom = t ? t.bottom - cr.top : 0;
    return stacked ? { x: k.left - cr.left + k.width / 2, y: k.top - cr.top } : { x: k.left - cr.left, y: k.top - cr.top + k.height / 2 };
  };
  const curve = (s: { x: number; y: number }, hb: { x: number; y: number }, t: number) => {
    const cx = stacked ? s.x : (s.x + hb.x) / 2, cy = stacked ? (s.y + hb.y) / 2 : s.y; const u = 1 - t;
    return { x: u * u * s.x + 2 * u * t * cx + t * t * hb.x, y: u * u * s.y + 2 * u * t * cy + t * t * hb.y };
  };
  function frame() {
    ctx.clearRect(0, 0, w, h);
    const H = hub(), S = sources();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(201,241,231,.10)";
    S.forEach((s) => { ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.quadraticCurveTo(stacked ? s.x : (s.x + H.x) / 2, stacked ? (s.y + H.y) / 2 : s.y, H.x, H.y); ctx.stroke(); ctx.fillStyle = "rgba(201,241,231,.5)"; ctx.beginPath(); ctx.arc(s.x, s.y, 3, 0, 7); ctx.fill(); });
    if (ps.length < (w < 700 ? 34 : 70) && Math.random() < 0.5) ps.push({ t: 0, sp: rand(0.003, 0.007), s: Math.floor(rand(0, S.length)), bad: Math.random() < 0.14, off: 0 });
    ps = ps.filter((p) => {
      p.t += p.sp; const s = S[p.s];
      if (p.bad && p.t > 0.62) { p.off += 1.6; const q = curve(s, H, 0.62); const x = q.x + p.off * 0.6, y = q.y + p.off * p.off * 0.02; ctx.fillStyle = `rgba(244,100,80,${Math.max(0, 1 - p.off / 70)})`; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); return p.off < 70; }
      if (p.t >= 1) return false;
      const q = curve(s, H, p.t); ctx.fillStyle = p.t > 0.9 ? "rgba(244,197,66,.95)" : "rgba(92,224,192,.95)"; ctx.shadowColor = "rgba(92,224,192,.8)"; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(q.x, q.y, 2.2, 0, 7); ctx.fill(); ctx.shadowBlur = 0; return true;
    });
    const pulse = 1 + Math.sin(performance.now() / 500) * 0.06;
    const g = ctx.createRadialGradient(H.x, H.y, 0, H.x, H.y, 46 * pulse); g.addColorStop(0, "rgba(92,224,192,.55)"); g.addColorStop(1, "rgba(92,224,192,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(H.x, H.y, 46 * pulse, 0, 7); ctx.fill();
    ctx.fillStyle = "#c9f1e7"; ctx.beginPath(); ctx.arc(H.x, H.y, 5, 0, 7); ctx.fill();
    /* keep the animation behind the copy: soften everything over the text column, clear it past the text */
    if (textRight > 0 && H.y > h * 0.2 && H.x > textRight - 8) {
      const m = ctx.createLinearGradient(0, 0, textRight + 70, 0);
      const k = Math.max(0, (textRight - 40) / (textRight + 70));
      m.addColorStop(0, "rgba(0,0,0,.72)"); m.addColorStop(k, "rgba(0,0,0,.72)"); m.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = m; ctx.fillRect(0, 0, textRight + 70, h); ctx.globalCompositeOperation = "source-over";
    }
    if (stacked && textBottom > 0) {
      const m = ctx.createLinearGradient(0, 0, 0, textBottom + 60);
      const k = Math.max(0, (textBottom - 30) / (textBottom + 60));
      m.addColorStop(0, "rgba(0,0,0,.72)"); m.addColorStop(k, "rgba(0,0,0,.72)"); m.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = m; ctx.fillRect(0, 0, w, textBottom + 60); ctx.globalCompositeOperation = "source-over";
    }
    raf = requestAnimationFrame(frame);
  }
  size(); addEventListener("resize", () => { size(); });
  if (reduce) { frame(); cancelAnimationFrame(raf); return; }
  whileVisible(c, () => { if (!raf) raf = requestAnimationFrame(frame); }, () => { cancelAnimationFrame(raf); raf = 0; });
}

/* ---------- live dashboard in the hero ---------- */
function liveDash() {
  const root = $("[data-live]"); if (!root) return;
  let clicks = 184200, conv = 9430, blocked = 2418;
  const set = (k: string, v: string) => { const e = $(`[data-k=${k}]`, root); if (e) e.textContent = v; };
  const line = $<SVGPathElement>("[data-spark]", root), area = $<SVGPathElement>("[data-area]", root);
  const pts: number[] = Array.from({ length: 24 }, (_, i) => 40 + Math.sin(i / 3) * 12 + i * 1.1 + rand(-4, 4));
  const draw = () => {
    const max = Math.max(...pts) + 6, min = Math.min(...pts) - 6;
    const xy = pts.map((v, i) => [(i / (pts.length - 1)) * 400, 110 - ((v - min) / (max - min)) * 100] as const);
    const d = xy.map(([x, y], i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join(" ");
    line?.setAttribute("d", d); area?.setAttribute("d", d + " V130 H0Z");
  };
  const feed = $("[data-feed]", root);
  const events = [
    ["conv", "Conversion", "Summer sale, IN", () => "$" + rand(18, 120).toFixed(2)], ["conv", "Install", "App launch, US", () => "$" + rand(2, 9).toFixed(2)],
    ["conv", "Lead", "Webinar, UK", () => "$" + rand(8, 30).toFixed(2)], ["bad", "Blocked", "Bot traffic, VN", () => "bot"], ["bad", "Blocked", "Duplicate order, BR", () => "dup"],
    ["conv", "Conversion", "Retargeting, AE", () => "$" + rand(25, 90).toFixed(2)], ["bad", "Blocked", "Proxy, RU", () => "proxy"],
  ] as const;
  const add = () => {
    const [k, a, b, v] = events[Math.floor(rand(0, events.length))];
    if (k === "bad") blocked += 1; else conv += 1; clicks += Math.round(rand(8, 40));
    pts.push(pts[pts.length - 1] + rand(-3, 5)); pts.shift(); draw();
    set("clicks", fmt(clicks)); set("conv", fmt(conv)); set("blocked", fmt(blocked));
    if (feed) { const li = document.createElement("li"); li.className = "slide-in flex items-center gap-3 rounded-lg px-3 py-2 " + (k === "bad" ? "bg-pink/10" : "bg-mist"); li.innerHTML = `<span class="h-2 w-2 shrink-0 rounded-full ${k === "bad" ? "bg-pink" : "bg-blue"}"></span><span class="min-w-0 flex-1"><b class="block truncate text-navy">${a}</b><span class="block truncate text-xs text-grey">${b}</span></span><b class="${k === "bad" ? "text-pink" : "text-green"}">${v()}</b>`; feed.prepend(li); while (feed.children.length > 4) feed.lastElementChild!.remove(); }
  };
  draw(); for (let i = 0; i < 4; i++) add();
  if (reduce) return;
  let id = 0; whileVisible(root, () => { if (!id) id = window.setInterval(add, 1300); }, () => { clearInterval(id); id = 0; });
}

/* ---------- counters ---------- */
function counters() {
  const els = $$("[data-count]"); if (!els.length) return;
  const run = (el: HTMLElement) => {
    const to = Number(el.dataset.count), suf = el.dataset.suffix || "", dec = Number(el.dataset.dec || 0), dur = 1400, t0 = performance.now();
    const step = (t: number) => { const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = (to * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suf; if (p < 1) requestAnimationFrame(step); };
    reduce ? (el.textContent = to.toLocaleString("en-US") + suf) : requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((l) => l.forEach((i) => { if (i.isIntersecting) { run(i.target as HTMLElement); io.unobserve(i.target); } }), { threshold: 0.4 });
  els.forEach((e) => io.observe(e));
}

/* ---------- fraud simulator ---------- */
function fraudSim() {
  const root = $("[data-sim]"); if (!root) return;
  const kinds = [["clean", 70, "Real visitor"], ["bot", 11, "Bot traffic"], ["proxy", 8, "Proxy or VPN"], ["dup", 7, "Duplicate conversion"], ["device", 4, "Device mismatch"]] as const;
  const rules: Record<string, boolean> = { bot: true, proxy: true, dup: false, device: false };
  const cnt = { clean: 0, blocked: 0, leaked: 0 }; let saved = 0, leaked = 0; const list = $("[data-sim-list]", root)!;
  $$<HTMLInputElement>("[data-rule]", root).forEach((i) => { rules[i.dataset.rule!] = i.checked; i.addEventListener("change", () => { rules[i.dataset.rule!] = i.checked; track("sim_rule", { rule: i.dataset.rule, on: i.checked }); }); });
  const out = () => { $("[data-s=clean]", root)!.textContent = fmt(cnt.clean); $("[data-s=blocked]", root)!.textContent = fmt(cnt.blocked); $("[data-s=leaked]", root)!.textContent = "$" + fmt(leaked); $("[data-s=saved]", root)!.textContent = "$" + fmt(saved); const tot = cnt.blocked + cnt.leaked || 1; ($("[data-s=bar]", root) as HTMLElement).style.width = (cnt.blocked / tot) * 100 + "%"; };
  const tick = () => {
    let r = Math.random() * 100; let k: (typeof kinds)[number] = kinds[0];
    for (const x of kinds) { if (r < x[1]) { k = x; break; } r -= x[1]; }
    const cost = 0.9; let status = "ok";
    if (k[0] === "clean") cnt.clean++; else if (rules[k[0]]) { cnt.blocked++; saved += cost; status = "blocked"; } else { cnt.leaked++; leaked += cost; status = "leaked"; }
    const li = document.createElement("li");
    li.className = "slide-in flex items-center gap-3 rounded-lg px-3 py-2 text-sm " + (status === "ok" ? "bg-white/5 text-sky/90" : status === "blocked" ? "bg-green/20 text-white" : "bg-pink/25 text-white");
    li.innerHTML = `<span class="w-20 shrink-0 text-xs font-bold uppercase tracking-wide ${status === "ok" ? "text-sky/60" : status === "blocked" ? "text-mint" : "text-yellow"}">${status === "ok" ? "Passed" : status === "blocked" ? "Blocked" : "Leaked"}</span><span class="min-w-0 flex-1 truncate">${k[2]}</span><span class="text-xs opacity-70">${["IN", "US", "UK", "DE", "BR", "AE"][Math.floor(rand(0, 6))]}</span>`;
    list.prepend(li); while (list.children.length > 7) list.lastElementChild!.remove(); out();
  };
  out(); if (reduce) { for (let i = 0; i < 30; i++) tick(); return; }
  let id = 0; whileVisible(root, () => { if (!id) id = window.setInterval(tick, 380); }, () => { clearInterval(id); id = 0; });
}

/* ---------- platform tour (scroll-driven steps) ---------- */
function tour() {
  const root = $("[data-tour]"); if (!root) return;
  const steps = $$("[data-step]", root), panels = $$("[data-panel]", root), dots = $$("[data-dot]", root);
  const set = (n: number) => { panels.forEach((p, i) => p.classList.toggle("on", i === n)); steps.forEach((s, i) => s.toggleAttribute("data-active", i === n)); dots.forEach((d, i) => { const b = d.firstElementChild!; b.classList.toggle("bg-blue", i === n); b.classList.toggle("bg-line", i !== n); d.setAttribute("aria-current", String(i === n)); }); };
  set(0);
  const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) set(steps.indexOf(e.target as HTMLElement)); }), { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((s) => io.observe(s));
  dots.forEach((d, i) => d.addEventListener("click", () => steps[i].scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" })));
}

/* ---------- carousel ---------- */
function carousel() {
  $$("[data-carousel]").forEach((root) => {
    const row = $("[data-row]", root)!, prev = $<HTMLButtonElement>("[data-prev]", root), next = $<HTMLButtonElement>("[data-next]", root);
    const step = () => { const c = row.firstElementChild as HTMLElement | null; return c ? c.getBoundingClientRect().width + (parseFloat(getComputedStyle(row).columnGap) || 0) : row.clientWidth; };
    const sync = () => { const max = row.scrollWidth - row.clientWidth - 2; if (prev) prev.disabled = row.scrollLeft <= 2; if (next) next.disabled = row.scrollLeft >= max; };
    prev?.addEventListener("click", () => row.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
    next?.addEventListener("click", () => row.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
    row.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    addEventListener("resize", sync, { passive: true }); sync();
  });
}

/* ---------- header shadow on scroll, scroll progress ---------- */
function chrome() {
  const h = document.getElementById("site-header"), bar = document.getElementById("progress");
  const on = () => { const y = scrollY, max = document.documentElement.scrollHeight - innerHeight; h?.classList.toggle("shadow-card", y > 8); if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`; };
  addEventListener("scroll", on, { passive: true }); on();
}

chrome();
const later = (fn: () => void) => ("requestIdleCallback" in window ? (window as any).requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200));
/* one start-up job per idle slot, so no single task holds the main thread */
const jobs = [counters, tour, carousel, fraudSim, liveDash, heroCanvas];
const step = () => { const job = jobs.shift(); if (job) later(() => { job(); setTimeout(step, 30); }); };
step();
