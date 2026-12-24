import { getRedisClient } from './redis.js'
import { checkBasicAuth } from './auth.js'
import { getDateRange } from './dates.js'
import { aggregate } from './aggregate.js'
import { renderDashboardHTML } from './render.js'

const VALID_RANGES = ['7d', '30d', '90d', 'all']

export async function handleDashboard(request, env) {
  if (!checkBasicAuth(request, env)) {
    return new Response('Unauthorized', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="analytics"' },
    })
  }

  const url = new URL(request.url)
  const requestedRange = url.searchParams.get('range')
  const range = VALID_RANGES.includes(requestedRange) ? requestedRange : '7d'

  const redis = getRedisClient(env)
  const dates = await getDateRange(range, redis)
  const data = await aggregate(redis, dates)

  const html = renderDashboardHTML({ range, ...data })
  return new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}
