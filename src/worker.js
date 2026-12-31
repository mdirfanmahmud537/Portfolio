// Portfolio contact endpoint (Cloudflare Worker + Static Assets).
//
// Static files are served from dist/ via the ASSETS binding. This Worker
// only handles POST /api/contact; everything else delegates to assets.
//
// Required Worker secrets (set with `wrangler secret put`, never in code):
//   TURNSTILE_SECRET_KEY   - Cloudflare Turnstile secret key
//   WEB3FORMS_ACCESS_KEY   - Web3Forms access key (public identifier;
//                            handed to the browser only after Turnstile
//                            verification, see handleContact below)
// Until both are set, /api/contact returns 503 and the page honestly falls
// back to LinkedIn / WhatsApp. No database, no stored messages, no PII logs.

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };
const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_MAX = 5; // submissions per IP per hour (approximate, per colo)
const RATE_LIMIT_WINDOW_SECONDS = 3600;

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; sandbox"
    }
  });
}

function clean(value) {
  if (typeof value !== 'string') return '';
  // Strip control characters (except newline/tab in message bodies handled by caller limits).
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

export function validateSubmission(input) {
  if (!input || typeof input !== 'object') return { error: 'invalid_body' };
  if (clean(input.website)) return { error: 'spam' }; // honeypot
  const name = clean(input.name);
  const email = clean(input.email);
  const subject = clean(input.subject);
  const message = clean(input.message);
  if (name.length < 2 || name.length > LIMITS.name || /[\r\n]/.test(name)) {
    return { error: 'invalid_name' };
  }
  if (
    email.length > LIMITS.email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ||
    /[\r\n]/.test(email)
  ) {
    return { error: 'invalid_email' };
  }
  if (subject.length < 3 || subject.length > LIMITS.subject || /[\r\n]/.test(subject)) {
    return { error: 'invalid_subject' };
  }
  if (message.length < 10 || message.length > LIMITS.message) return { error: 'invalid_message' };
  const token = clean(input['cf-turnstile-response']);
  if (!token) return { error: 'missing_turnstile' };
  return { value: { name, email, subject, message, token } };
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Approximate rate limit via Cache API (per Cloudflare colo). For a hard
// global limit, also add a dashboard WAF rate-limiting rule on /api/contact.
async function rateLimitKey(ip) {
  return new Request(`https://rate-limit.invalid/contact/${await sha256Hex(ip)}`);
}

async function rateLimitCount(ip) {
  if (typeof caches === 'undefined' || !caches.default) return 0;
  const hit = await caches.default.match(await rateLimitKey(ip));
  return hit ? Number(await hit.text()) || 0 : 0;
}

// Only successful, Turnstile-verified submissions consume quota, so
// failed attempts (or a shared NAT address) cannot lock out a visitor
// who never actually sent anything.
async function recordSubmission(ip, count) {
  if (typeof caches === 'undefined' || !caches.default) return;
  await caches.default.put(
    await rateLimitKey(ip),
    new Response(String(count + 1), {
      headers: { 'Cache-Control': `public, max-age=${RATE_LIMIT_WINDOW_SECONDS}` }
    })
  );
}

async function handleContact(request, env) {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });
  if (!env.TURNSTILE_SECRET_KEY || !env.WEB3FORMS_ACCESS_KEY) {
    return json(503, { ok: false, error: 'not_configured' });
  }
  const contentType = (request.headers.get('Content-Type') || '')
    .split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    return json(415, { ok: false, error: 'unsupported_media_type' });
  }
  const declaredLength = Number(request.headers.get('Content-Length') || 0);
  if (!Number.isFinite(declaredLength) || declaredLength < 0 || declaredLength > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: 'too_large' });
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return json(413, { ok: false, error: 'too_large' });
  }
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: 'invalid_json' });
  }

  const { value, error } = validateSubmission(input);
  if (error) return json(400, { ok: false, error });

  // Same-origin only: browsers send Origin on POST; reject cross-site
  // callers outright instead of relying on CORS preflight alone.
  const origin = request.headers.get('Origin');
  if (origin) {
    let originHost = '';
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = '';
    }
    if (originHost !== new URL(request.url).host) {
      return json(403, { ok: false, error: 'cross_origin' });
    }
  }

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const priorCount = await rateLimitCount(ip);
  if (priorCount >= RATE_LIMIT_MAX) return json(429, { ok: false, error: 'rate_limited' });

  // Verify Turnstile server-side (the only trustworthy check).
  const verifyBody = new FormData();
  verifyBody.append('secret', String(env.TURNSTILE_SECRET_KEY).trim());
  verifyBody.append('response', value.token);
  if (ip !== 'unknown') verifyBody.append('remoteip', ip);
  let verifyRes;
  try {
    verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: verifyBody
    });
  } catch {
    return json(502, { ok: false, error: 'turnstile_unavailable' });
  }
  const verify = await verifyRes.json().catch(() => ({}));
  if (!verifyRes.ok || !verify.success) {
    return json(403, { ok: false, error: 'turnstile_failed' });
  }
  // The token must have been solved on this hostname, not replayed
  // from another site that happens to share the widget.
  if (verify.hostname && verify.hostname !== new URL(request.url).hostname) {
    return json(403, { ok: false, error: 'turnstile_failed' });
  }
  await recordSubmission(ip, priorCount);

  // Web3Forms' free plan rejects server-side submissions (403 "This
  // method is not allowed"; server use needs a paid plan + IP
  // safelisting, and Worker egress IPs are not stable). Its intended
  // free path is a browser submission, and the access key is a public
  // identifier by design (it only routes mail to the owner's inbox).
  // So: after server-side validation + Turnstile + rate limiting here,
  // hand the key to this verified browser session and let it submit
  // directly to Web3Forms. The key never sits in the page source, and
  // bots must solve Turnstile (and stay under the rate limit) to get it.
  return json(200, {
    ok: true,
    delivery: {
      endpoint: 'https://api.web3forms.com/submit',
      access_key: String(env.WEB3FORMS_ACCESS_KEY).trim()
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') return handleContact(request, env);
    if (url.pathname.startsWith('/api/')) return json(404, { ok: false, error: 'not_found' });
    return env.ASSETS.fetch(request);
  }
};
