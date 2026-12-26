import { handleGeo } from './geo';

interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/geo') {
      if (request.method !== 'GET')
        return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'GET' } });
      return handleGeo(request);
    }
    if (url.pathname.startsWith('/api/')) return new Response('Not Found', { status: 404 });
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
