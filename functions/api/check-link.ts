// Cloudflare Pages Function: GET /api/check-link?url=...
// Follows redirects by hand (max 10 hops), times each hop, and returns the trace.
// Blocks private and local addresses so it cannot be used to probe internal networks.
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
// private, loopback, link-local, carrier-grade NAT, multicast, any IPv6 literal, and internal names
const blocked = /^(localhost|0\.|10\.|127\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.|22[4-9]\.|2[3-5]\d\.|\[.*\]$|.*\.(local|internal|localhost|lan)$)/i;
const unsafe = (u: URL) => blocked.test(u.hostname) || !!u.username || !!u.password || (u.port !== "" && u.port !== "80" && u.port !== "443") || !u.hostname.includes(".");

export const onRequestGet = async ({ request }: { request: Request }) => {
  const raw = (new URL(request.url).searchParams.get("url") || "").trim();
  if (!raw) return json({ ok: false, error: "Enter a link to check." }, 400);
  if (raw.length > 2048) return json({ ok: false, error: "That link is too long to check." }, 414);
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw) && !/^https?:\/\//i.test(raw)) return json({ ok: false, error: "Only http and https links can be checked." }, 400);
  let u: URL;
  try { u = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`); } catch { return json({ ok: false, error: "Enter a valid URL." }, 400); }
  if (!/^https?:$/.test(u.protocol) || unsafe(u)) return json({ ok: false, error: "That address cannot be checked." }, 400);

  const hops: { url: string; status: number; ms: number }[] = [];
  let current = u.href; const t0 = Date.now();
  for (let n = 0; n < 10; n++) {
    const s = Date.now();
    let res: Response;
    try { res = await fetch(current, { redirect: "manual", method: "GET", headers: { "user-agent": "PathwiseLinkChecker/1.0" }, signal: AbortSignal.timeout(6000) }); }
    catch (e) { hops.push({ url: current, status: 0, ms: Date.now() - s }); return json({ ok: false, hops, error: (e as Error).name === "TimeoutError" ? "The destination took too long to respond." : "The destination did not respond." }); }
    hops.push({ url: current, status: res.status, ms: Date.now() - s });
    const loc = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && loc) {
      try { const next = new URL(loc, current); if (!/^https?:$/.test(next.protocol) || unsafe(next)) return json({ ok: false, hops, error: "Redirected to a blocked address." }); current = next.href; } catch { break; }
    } else break;
  }
  if (hops.length >= 10 && hops[hops.length - 1].status >= 300 && hops[hops.length - 1].status < 400) return json({ ok: false, hops, status: hops[hops.length - 1].status, total_ms: Date.now() - t0, error: "Too many redirects (more than 10)." });
  const last = hops[hops.length - 1];
  return json({ ok: last.status >= 200 && last.status < 400, hops, final: last.url, status: last.status, total_ms: Date.now() - t0 });
};

export const onRequest = async () => json({ ok: false, error: "Method not allowed." }, 405);
