import { isIP } from "node:net";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const upstream = "https://relief-plus-proactive.shawnjohnstondc.chatgpt.site";
const clinicOrigins = new Set(["https://www.myreliefplus.com", "https://myreliefplus.com"]);
const sessionName = "__Secure-rp_dashboard";
const eventPath = /^\/api\/schedule\/events\/[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/;
const photoPath = /^\/api\/schedule\/photos\/[\da-f]{64}$/;
const partPath = /^\/api\/schedule\/parts\/[\da-f]{64}\/(?:0|[1-9]\d?)$/;
const transferId = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;
const documentPolicy = [
  "default-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:",
  "style-src 'unsafe-inline'",
  "connect-src 'self' blob: data:",
  "img-src 'self' blob: data:",
  "worker-src 'self' blob:",
].join("; ");

function responseHeaders() {
  return new Headers({
    "Cache-Control": "private, no-store, max-age=0",
    "Vercel-CDN-Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Content-Security-Policy": documentPolicy,
  });
}

const signIn = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dashboard sign in | Relief Plus</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:#f5f4ed;color:#142b27;font:16px/1.5 Arial,sans-serif;display:grid;place-items:center;padding:24px}main{width:min(100%,410px);padding:clamp(25px,6vw,38px);background:#fff;border:1px solid #d5ddd6;border-radius:15px}.brand{display:flex;align-items:center;gap:10px;color:#173c31;font-size:21px;font-weight:650}.mark{display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:#244d40;color:white;font-family:Georgia,serif;font-weight:400}h1{margin:28px 0 20px;font:2.25rem/1.15 Georgia,serif;letter-spacing:-.03em}label{display:block;font-weight:600;margin-bottom:6px}input,button{width:100%;min-height:48px;border-radius:6px;font:inherit}input{padding:10px 12px;border:1px solid #84998d}button{margin-top:16px;border:0;background:#245140;color:white;font-weight:650;cursor:pointer}button:disabled{opacity:.65;cursor:wait}:focus-visible{outline:3px solid #71b099;outline-offset:3px}#notice{margin:12px 0 0;color:#8a3b28}#notice:empty{margin:0}a{display:inline-block;margin-top:24px;color:#3c6052;font-size:.9rem}
</style>
</head>
<body>
<main>
  <div class="brand"><span class="mark" aria-hidden="true">R+</span>Relief Plus</div>
  <h1>Staff dashboard</h1>
  <form id="entry">
    <label for="clinic-password">Dashboard password</label>
    <input id="clinic-password" name="staff-password" type="password" inputmode="numeric" autocomplete="current-password" maxlength="64" required>
    <button id="open" type="submit">Open dashboard</button>
    <p id="notice" role="status" aria-live="polite"></p>
  </form>
  <a href="/">Back to Relief Plus</a>
</main>
<script>
(() => {
  const entry = document.getElementById('entry');
  const input = document.getElementById('clinic-password');
  const button = document.getElementById('open');
  const notice = document.getElementById('notice');
  entry.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    let password = input.value;
    if (!password) return;
    input.value = '';
    button.disabled = true;
    button.textContent = 'Opening dashboard…';
    notice.textContent = '';
    try {
      const session = await fetch('/dashboard/session', {
        method: 'POST', credentials: 'same-origin', cache: 'no-store', redirect: 'error',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({password})
      });
      if (session.status === 429) {
        const seconds = Number(session.headers.get('Retry-After'));
        const minutes = Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds / 60) : 0;
        throw Error(minutes ? 'Too many attempts. Try again in ' + minutes + (minutes === 1 ? ' minute.' : ' minutes.') : 'Too many attempts. Please try again later.');
      }
      if (session.status === 401) throw Error('That password didn’t match. Try again.');
      if (!session.ok) throw Error('The dashboard is temporarily unavailable. Please try again.');
      const workspace = await fetch('/dashboard/workspace', {credentials:'same-origin', cache:'no-store', redirect:'error'});
      if (!workspace.ok || !workspace.headers.get('Content-Type')?.includes('text/html')) {
        throw Error('The workspace could not be opened. Allow cookies for this website and try again.');
      }
      const html = await workspace.text();
      if (!html.includes('id="unlockForm"') || !html.includes('id="encryptedData"')) {
        throw Error('The workspace could not be loaded. Please try again.');
      }
      // Execute the protected application's own scripts in this origin.
      document.open();
      document.write(html);
      document.close();
      if (document.readyState === 'loading') {
        await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, {once:true}));
      }
      const unlock = document.getElementById('unlockForm');
      const field = document.getElementById('password');
      field.value = password;
      password = '';
      unlock.dataset.clinicVerified = 'once';
      unlock.requestSubmit();
    } catch (error) {
      notice.textContent = error instanceof TypeError ? 'Check your connection and try again.' : error.message || 'Please try again.';
      button.disabled = false;
      button.textContent = 'Open dashboard';
      input.focus();
    } finally {
      password = '';
    }
  });
})();
</script></body></html>`;

function message(status: number, text: string, headers = responseHeaders()) {
  return Response.json({ error: text }, { status, headers });
}

function routePermitted(path: string, method: string, query: URLSearchParams) {
  if (path === "/api/schedule/events" && method === "GET") {
    return [...query.keys()].every(key => key === "cursor")
      && query.getAll("cursor").length <= 1 && (query.get("cursor") || "").length <= 8192;
  }
  if (partPath.test(path) && method === "PUT") {
    return [...query.keys()].length === 1 && /^[1-9]\d?$/.test(query.get("count") || "");
  }
  if (query.size) return false;
  if (path === "/workspace") return method === "GET" || method === "HEAD";
  if (path === "/session") return method === "GET" || method === "POST" || method === "DELETE";
  return (method === "GET" || method === "PUT") && (eventPath.test(path) || photoPath.test(path));
}

function sessionCookie(headers: Headers) {
  const matches = (headers.get("cookie") || "").split(";")
    .map(item => item.trim()).filter(item => item.startsWith(sessionName + "="));
  return matches.length === 1 && /^__Secure-rp_dashboard=[a-f0-9]{64}$/.test(matches[0])
    ? matches[0] : "";
}

async function handle(request: Request) {
  const here = new URL(request.url);
  const headers = responseHeaders();
  if (!clinicOrigins.has(here.origin)) return message(404, "Page not found.");
  if ((here.pathname === "/dashboard" || here.pathname === "/dashboard/") && !here.search) {
    if (request.method !== "GET" && request.method !== "HEAD") return message(405, "Method unavailable.");
    headers.set("Content-Type", "text/html; charset=utf-8");
    return new Response(request.method === "HEAD" ? null : signIn, { headers });
  }
  const path = here.pathname.slice("/dashboard".length);
  if (!here.pathname.startsWith("/dashboard/") || !routePermitted(path, request.method, here.searchParams)) {
    return message(404, "Page not found.");
  }
  const writes = request.method !== "GET" && request.method !== "HEAD";
  const site = request.headers.get("sec-fetch-site");
  if (writes && (request.headers.get("origin") !== here.origin || (site && site !== "same-origin"))) {
    return message(403, "Open the dashboard on the clinic website.");
  }
  const credential = process.env.RELIEF_DASHBOARD_SERVICE_TOKEN;
  if (!credential) return message(503, "The dashboard is temporarily unavailable.");

  const forwarded = new Headers({
    "Accept": path === "/workspace" ? "text/html" : "*/*",
    "OAI-Sites-Authorization": "Bearer " + credential,
    "X-Relief-Clinic-Origin": here.origin,
  });
  if (writes) forwarded.set("Origin", here.origin);
  const cookie = sessionCookie(request.headers);
  if (cookie) forwarded.set("Cookie", cookie);
  if (path === "/session" && request.method === "POST") {
    const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim();
    if (process.env.VERCEL === "1" && ip && isIP(ip)) forwarded.set("X-Relief-Client-IP", ip);
  }
  if (partPath.test(path)) {
    const upload = request.headers.get("x-relief-upload");
    if (!upload || !transferId.test(upload)) return message(400, "Invalid photo transfer.");
    forwarded.set("X-Relief-Upload", upload);
  }
  if (request.body) {
    const type = request.headers.get("content-type");
    if (type) forwarded.set("Content-Type", type);
  }
  const options: RequestInit & { duplex?: "half" } = {
    method: request.method, headers: forwarded, cache: "no-store", redirect: "manual",
  };
  if (request.body) {
    options.body = request.body;
    options.duplex = "half";
  }
  try {
    const result = await fetch(upstream + "/clinic" + path + here.search, options);
    if (result.status >= 300 && result.status < 400) {
      await result.body?.cancel();
      return message(503, "The dashboard is temporarily unavailable.");
    }
    const type = result.headers.get("content-type") || "";
    // A hosting login document is never part of the staff-facing application.
    if (type.includes("text/html") && (path !== "/workspace" || !result.ok)) {
      await result.body?.cancel();
      return message(503, "The dashboard is temporarily unavailable.");
    }
    if (type) headers.set("Content-Type", type);
    const retry = result.headers.get("retry-after");
    if (retry && /^\d{1,8}$/.test(retry)) headers.set("Retry-After", retry);
    if (path === "/session") {
      for (const line of result.headers.getSetCookie()) {
        const issued = /^__Secure-rp_dashboard=([a-f0-9]{64}|);/.exec(line);
        const maxAge = /(?:^|;\s*)Max-Age=(\d{1,7})(?:;|$)/i.exec(line);
        if (issued && maxAge) {
          headers.set("Set-Cookie", sessionName + "=" + issued[1] + "; Path=/dashboard; Max-Age=" + maxAge[1] + "; Secure; HttpOnly; SameSite=Strict");
          break;
        }
      }
    }
    return new Response(result.body, {status: result.status, headers});
  } catch {
    return message(503, "The dashboard is temporarily unavailable.");
  }
}

export { handle as GET, handle as HEAD, handle as POST, handle as PUT, handle as DELETE };
