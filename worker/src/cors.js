const ALLOWED_ORIGINS = ['https://michfeng.com', 'http://localhost:5173', 'http://localhost:4173']

function corsHeaders(request) {
  const origin = request.headers.get('Origin')
  if (!origin || !ALLOWED_ORIGINS.includes(origin)) return {}
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  }
}

export function withCors(response, request) {
  const headers = new Headers(response.headers)
  for (const [key, value] of Object.entries(corsHeaders(request))) headers.set(key, value)
  return new Response(response.body, { status: response.status, headers })
}

export function handlePreflight(request) {
  return new Response(null, { status: 204, headers: corsHeaders(request) })
}
