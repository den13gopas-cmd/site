export async function onRequest({ request, env }) {
  if (!env.API_ORIGIN) {
    return new Response('API_ORIGIN is not configured', { status: 500 });
  }

  let upstreamOrigin;
  try {
    upstreamOrigin = new URL(env.API_ORIGIN).origin;
  } catch {
    return new Response('API_ORIGIN must be a valid URL', { status: 500 });
  }

  const incomingUrl = new URL(request.url);
  const upstreamUrl = new URL(`${incomingUrl.pathname}${incomingUrl.search}`, upstreamOrigin);
  const headers = new Headers(request.headers);
  headers.delete('host');
  const method = request.method.toUpperCase();
  const body = method === 'GET' || method === 'HEAD' ? undefined : request.body;

  return fetch(new Request(upstreamUrl, {
    method,
    headers,
    body,
    redirect: request.redirect,
    ...(body ? { duplex: 'half' } : {}),
  }));
}