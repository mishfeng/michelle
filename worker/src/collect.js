import { getRedisClient } from './redis.js'
import { isBotUA } from './bots.js'
import { validatePayload } from './validate.js'
import { todayUTC, epochDay } from './dates.js'
import { withCors } from './cors.js'

const MAX_BODY_LENGTH = 10000

function hostnameOfReferrer(referrer) {
  if (!referrer) return 'direct'
  try {
    return new URL(referrer).hostname || 'direct'
  } catch {
    return 'direct'
  }
}

export async function handleCollect(request, env) {
  const ua = request.headers.get('User-Agent') || ''
  if (isBotUA(ua)) {
    return withCors(new Response(null, { status: 204 }), request)
  }

  const text = await request.text()
  if (text.length > MAX_BODY_LENGTH) {
    return withCors(new Response('payload too large', { status: 413 }), request)
  }

  let data
  try {
    data = JSON.parse(text)
  } catch {
    return withCors(new Response('invalid JSON', { status: 400 }), request)
  }

  const result = validatePayload(data)
  if (!result.ok) {
    return withCors(new Response(result.error, { status: 400 }), request)
  }
  const payload = result.value

  try {
    const redis = getRedisClient(env)
    const today = todayUTC()
    const pipeline = redis.pipeline()

    pipeline.pfadd(`visitors:${today}`, payload.visitor_id)
    pipeline.pfadd(`sessions:${today}`, payload.session_id)

    if (payload.type === 'pageview') {
      pipeline.incr(`pageviews:${today}`)
      pipeline.zincrby(`pages:${today}`, 1, payload.path)
      pipeline.zincrby(`referrers:${today}`, 1, hostnameOfReferrer(payload.referrer))
      // request.cf.country is computed by Cloudflare's edge network from the
      // connection itself — we never see or store the visitor's raw IP.
      pipeline.zincrby(`countries:${today}`, 1, request.cf?.country || 'unknown')
    } else {
      pipeline.zincrby(`events:${today}`, 1, payload.event_name)
    }

    pipeline.zadd('known_dates', { score: epochDay(today), member: today })

    await pipeline.exec()
    return withCors(new Response(null, { status: 204 }), request)
  } catch {
    return withCors(new Response('internal error', { status: 500 }), request)
  }
}
