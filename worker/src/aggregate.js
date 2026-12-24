// @upstash/redis has returned ZRANGE...WITHSCORES both as a flat
// [member, score, member, score, ...] array and as [{member, score}, ...]
// objects across SDK versions — normalize once here so nothing downstream
// has to know which shape the installed version returns.
function normalizeZRange(raw) {
  if (!raw || raw.length === 0) return []
  if (typeof raw[0] === 'object' && raw[0] !== null && 'member' in raw[0]) {
    return raw.map((entry) => ({ member: entry.member, score: Number(entry.score) }))
  }
  const result = []
  for (let i = 0; i < raw.length; i += 2) {
    result.push({ member: raw[i], score: Number(raw[i + 1]) })
  }
  return result
}

export async function topN(redis, prefix, dates, n = 10) {
  if (dates.length === 1) {
    const raw = await redis.zrange(`${prefix}:${dates[0]}`, 0, n - 1, { rev: true, withScores: true })
    return normalizeZRange(raw)
  }

  const keys = dates.map((d) => `${prefix}:${d}`)
  const tmpKey = `tmp:${prefix}:${crypto.randomUUID()}`
  await redis.zunionstore(tmpKey, keys.length, keys)
  await redis.expire(tmpKey, 60)
  const raw = await redis.zrange(tmpKey, 0, n - 1, { rev: true, withScores: true })
  return normalizeZRange(raw)
}

export async function aggregate(redis, dates) {
  const visitorKeys = dates.map((d) => `visitors:${d}`)
  const sessionKeys = dates.map((d) => `sessions:${d}`)
  const pageviewKeys = dates.map((d) => `pageviews:${d}`)

  const [visitors, sessions, pageviewValues, topPages, topReferrers, topEvents, topCountries] = await Promise.all([
    redis.pfcount(...visitorKeys),
    redis.pfcount(...sessionKeys),
    redis.mget(...pageviewKeys),
    topN(redis, 'pages', dates),
    topN(redis, 'referrers', dates),
    topN(redis, 'events', dates),
    topN(redis, 'countries', dates),
  ])

  const pageviews = pageviewValues.reduce((sum, value) => sum + (Number(value) || 0), 0)

  return { visitors, sessions, pageviews, topPages, topReferrers, topEvents, topCountries }
}
