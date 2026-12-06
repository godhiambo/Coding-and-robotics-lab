// Cloudflare Worker entry: serves the static site from ./site and runs the /api/* routes on the server
// (Mila via Gemini, plus the classroom + competition API on D1).
import { onRequestPost } from "../functions/api/mila.js";
import { handleApi, milaAllowed, milaQuota } from "./api.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/mila") {
      if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { allow: "POST" } });
      // Only this site may call Mila (blocks other websites from spending the AI budget).
      const origin = request.headers.get("origin");
      if (origin) { let ok = false; try { ok = new URL(origin).host === url.host; } catch (e) {} if (!ok) return new Response(JSON.stringify({ error: "Not allowed." }), { status: 403, headers: { "content-type": "application/json" } }); }
      // Competition rules: block Mila for a learner whose open attempt has Mila switched off.
      let lt = "", ac = "", tc = "", tk = "";
      try { const bb = (await request.clone().json()) || {}; lt = String(bb.lt || ""); ac = String(bb.ac || "").slice(0, 20); tc = String(bb.tc || "").slice(0, 20); tk = String(bb.tk || "").slice(0, 40); } catch (e) {}
      if (lt && !(await milaAllowed(env, lt))) {
        return new Response(JSON.stringify({ error: "Mila is switched off for this competition." }), { status: 403, headers: { "content-type": "application/json" } });
      }
      const q = await milaQuota(env, request, lt, ac, tc, tk);
      if (q) return new Response(JSON.stringify(q), { status: 429, headers: { "content-type": "application/json", "cache-control": "no-store" } });
      return onRequestPost({ request, env, ctx });
    }
    if (url.pathname.startsWith("/api/")) return handleApi(request, env, url.pathname.slice(5));
    return env.ASSETS.fetch(request);
  },
};
