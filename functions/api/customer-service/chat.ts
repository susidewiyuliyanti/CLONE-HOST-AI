import { handleCustomerServiceChat } from '../../../shared/customerServiceAI.ts';

interface PagesContext {
  request: Request;
  env: {
    GEMINI_API_KEY?: string;
  };
}

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  let body: unknown;
  try {
    body = await context.request.json();
  } catch {
    return Response.json(
      { error: 'Format JSON tidak valid.' },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const apiKey =
    context.env?.GEMINI_API_KEY ||
    (typeof process !== 'undefined' ? process.env?.GEMINI_API_KEY : undefined);

  const result = await handleCustomerServiceChat(apiKey, body);
  return Response.json(result.body, {
    status: result.status,
    headers: CORS_HEADERS,
  });
}
