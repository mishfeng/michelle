const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const DEVICE_TYPES = ['mobile', 'tablet', 'desktop']
const TYPES = ['pageview', 'event']
const UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']

function isNonEmptyString(value, maxLength) {
  return typeof value === 'string' && value.length > 0 && value.length <= maxLength
}

// Strict allowlist: validates shape/length/type and returns a brand-new
// object containing only known fields — anything unexpected in the input is
// silently dropped rather than passed through to Redis.
export function validatePayload(data) {
  if (typeof data !== 'object' || data === null) return { ok: false, error: 'payload must be an object' }

  if (!TYPES.includes(data.type)) return { ok: false, error: 'invalid type' }
  if (!isNonEmptyString(data.visitor_id, 64) || !UUID_RE.test(data.visitor_id)) {
    return { ok: false, error: 'invalid visitor_id' }
  }
  if (!isNonEmptyString(data.session_id, 64) || !UUID_RE.test(data.session_id)) {
    return { ok: false, error: 'invalid session_id' }
  }
  if (!isNonEmptyString(data.path, 500) || !data.path.startsWith('/')) {
    return { ok: false, error: 'invalid path' }
  }
  if (data.referrer !== undefined && data.referrer !== '' && !isNonEmptyString(data.referrer, 500)) {
    return { ok: false, error: 'invalid referrer' }
  }
  if (!DEVICE_TYPES.includes(data.device_type)) return { ok: false, error: 'invalid device_type' }
  if (
    typeof data.viewport_width !== 'number' ||
    data.viewport_width < 0 ||
    data.viewport_width > 20000 ||
    typeof data.viewport_height !== 'number' ||
    data.viewport_height < 0 ||
    data.viewport_height > 20000
  ) {
    return { ok: false, error: 'invalid viewport' }
  }
  if (!isNonEmptyString(data.browser, 50) || !isNonEmptyString(data.os, 50)) {
    return { ok: false, error: 'invalid browser/os' }
  }

  if (data.type === 'event') {
    if (!isNonEmptyString(data.event_name, 100)) return { ok: false, error: 'invalid event_name' }
    if (data.event_detail !== undefined && !isNonEmptyString(data.event_detail, 500)) {
      return { ok: false, error: 'invalid event_detail' }
    }
  }

  const value = {
    type: data.type,
    visitor_id: data.visitor_id,
    session_id: data.session_id,
    path: data.path,
    referrer: data.referrer || '',
    device_type: data.device_type,
    viewport_width: data.viewport_width,
    viewport_height: data.viewport_height,
    browser: data.browser,
    os: data.os,
  }
  for (const key of UTM_FIELDS) {
    if (isNonEmptyString(data[key], 200)) value[key] = data[key]
  }
  if (data.type === 'event') {
    value.event_name = data.event_name
    if (data.event_detail !== undefined) value.event_detail = data.event_detail
  }

  return { ok: true, value }
}
