// Netlify Function: Gemini API 키를 서버에서만 사용하도록 중계합니다.
const MODEL = 'gemini-3-flash-preview';
// Netlify AI Gateway가 켜져 있으면 GOOGLE_GEMINI_BASE_URL 이 자동 주입됩니다. 없으면 Google API를 직접 호출합니다.

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }
  const apiKey = Netlify.env.get('GEMINI_API_KEY');
  if (!apiKey) {
    return Response.json({ error: 'GEMINI_API_KEY is not configured' }, { status: 500 });
  }
  let payload;
  try {
    payload = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  const upstream = await fetch(
    `${(Netlify.env.get('GOOGLE_GEMINI_BASE_URL') || 'https://generativelanguage.googleapis.com').replace(/\/$/, '')}/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(payload),
    }
  );
  const text = await upstream.text();
  return new Response(text, {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const config = { path: '/api/gemini' };
