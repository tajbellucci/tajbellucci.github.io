/* The front door. New visitors to quill.verticalguild.com see the landing page. "/?app" and every other address open the app.
   People who already use Quill never get here: their saved copy of the app answers first. */
export async function onRequest({ request, env, next }) {
  const u = new URL(request.url);
  if (u.hostname !== 'quill.verticalguild.com' || u.searchParams.has('app') || !/^(GET|HEAD)$/.test(request.method)) return next();
  const r = await env.ASSETS.fetch(new Request(new URL('/welcome', u), { method: request.method })).catch(() => null);
  if (!r || r.status !== 200) return next();
  const h = new Headers(r.headers); h.set('cache-control', 'public, max-age=0, must-revalidate'); h.set('x-frame-options', 'DENY'); h.set('content-security-policy', "frame-ancestors 'none'; object-src 'none'; base-uri 'self'"); h.delete('access-control-allow-origin');
  return new Response(r.body, { status: 200, headers: h });
}
