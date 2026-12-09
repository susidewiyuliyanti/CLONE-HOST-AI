import { handleCustomerServiceChat } from './shared/customerServiceAI.ts';

interface CloudflareAssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface WorkerEnv {
  GEMINI_API_KEY?: string;
  ASSETS: CloudflareAssetsBinding;
}

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/customer-service/chat') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      if (request.method !== 'POST') {
        return Response.json(
          { error: 'Method not allowed' },
          { status: 405, headers: CORS_HEADERS }
        );
      }

      let body: unknown;
      try {
        body = await request.json();
      } catch {
        return Response.json(
          { error: 'Format JSON tidak valid.' },
          { status: 400, headers: CORS_HEADERS }
        );
      }

      const apiKey =
        env.GEMINI_API_KEY ||
        (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : undefined);

      const result = await handleCustomerServiceChat(apiKey, body);
      return Response.json(result.body, {
        status: result.status,
        headers: CORS_HEADERS,
      });
    }

    return env.ASSETS.fetch(request);
  },
};
