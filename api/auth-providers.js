export default async function authProviders(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).end();
  }

  const origin = process.env.VITE_SUPABASE_URL;
  const apiKey = process.env.VITE_SUPABASE_ANON_KEY;
  response.setHeader('Cache-Control', 'no-store');

  try {
    if (!origin || !apiKey) return response.status(503).json({ google: null });
    const settingsUrl = new URL('/auth/v1/settings', origin);
    if (settingsUrl.protocol !== 'https:') return response.status(503).json({ google: null });
    const settings = await fetch(settingsUrl, {
      headers: { apikey: apiKey },
      redirect: 'error',
      signal: AbortSignal.timeout(4500),
    });
    if (!settings.ok) return response.status(503).json({ google: null });
    const { external } = await settings.json();
    if (typeof external?.google !== 'boolean') return response.status(503).json({ google: null });
    response.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=30');
    return response.status(200).json({ google: external.google });
  } catch {
    return response.status(503).json({ google: null });
  }
}
