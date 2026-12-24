export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

const RANGES = [
  ['7d', '7 days'],
  ['30d', '30 days'],
  ['90d', '90 days'],
  ['all', 'All time'],
]

function statCard(label, value) {
  return `
    <div class="stat">
      <p class="stat-label">${escapeHtml(label)}</p>
      <p class="stat-value">${escapeHtml(String(value))}</p>
    </div>`
}

// ISO 3166-1 alpha-2 -> regional indicator flag emoji, e.g. "US" -> 🇺🇸.
// 'unknown' (no request.cf.country, e.g. local dev) falls through as-is.
function countryFlag(code) {
  if (!/^[A-Z]{2}$/i.test(code)) return ''
  return [...code.toUpperCase()].map((c) => String.fromCodePoint(127397 + c.charCodeAt(0))).join('')
}

function table(title, rows, emptyLabel, { isCountry = false } = {}) {
  const body = rows.length
    ? rows
        .map((r) => {
          const label = isCountry ? `${countryFlag(r.member)} ${escapeHtml(r.member)}`.trim() : escapeHtml(r.member)
          return `<tr><td>${label}</td><td class="num">${escapeHtml(String(r.score))}</td></tr>`
        })
        .join('')
    : `<tr><td colspan="2" class="empty">${escapeHtml(emptyLabel)}</td></tr>`

  return `
    <div class="panel">
      <h2>${escapeHtml(title)}</h2>
      <table>
        <tbody>${body}</tbody>
      </table>
    </div>`
}

export function renderDashboardHTML({
  range,
  visitors,
  sessions,
  pageviews,
  topPages,
  topReferrers,
  topEvents,
  topCountries,
}) {
  const tabs = RANGES.map(
    ([key, label]) =>
      `<a class="tab${key === range ? ' active' : ''}" href="?range=${key}">${escapeHtml(label)}</a>`,
  ).join('')

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Analytics</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #fff; color: #000; font-family: 'Figtree', -apple-system, sans-serif; }
  .wrap { max-width: 900px; margin: 0 auto; padding: 48px 24px; }
  h1 { font-size: 24px; font-weight: 700; margin: 0 0 24px; }
  h2 { font-size: 16px; font-weight: 600; margin: 0 0 12px; }
  .tabs { display: flex; gap: 8px; margin-bottom: 32px; flex-wrap: wrap; }
  .tab { text-decoration: none; color: rgba(0,0,0,0.6); border: 0.5px solid #ddd; border-radius: 100px; padding: 8px 16px; font-size: 14px; }
  .tab.active { background: #000; color: #fff; border-color: #000; }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 16px; margin-bottom: 32px; }
  .stat { border: 0.5px solid #ddd; border-radius: 8px; background: #f8f8f8; padding: 16px; }
  .stat-label { margin: 0 0 4px; font-size: 13px; color: rgba(0,0,0,0.5); }
  .stat-value { margin: 0; font-size: 28px; font-weight: 700; }
  .panels { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
  .panel { border: 0.5px solid #ddd; border-radius: 8px; background: #f8f8f8; padding: 16px; }
  table { width: 100%; border-collapse: collapse; font-size: 14px; }
  td { padding: 6px 0; border-bottom: 0.5px solid #ddd; }
  tr:last-child td { border-bottom: none; }
  td.num { text-align: right; color: rgba(0,0,0,0.6); }
  td.empty { color: rgba(0,0,0,0.4); text-align: center; padding: 16px 0; }
</style>
</head>
<body>
  <div class="wrap">
    <h1>Analytics</h1>
    <div class="tabs">${tabs}</div>
    <div class="stats">
      ${statCard('Unique visitors', visitors)}
      ${statCard('Sessions', sessions)}
      ${statCard('Pageviews', pageviews)}
    </div>
    <div class="panels">
      ${table('Top pages', topPages, 'No pageviews yet')}
      ${table('Top referrers', topReferrers, 'No referrers yet')}
      ${table('Top countries', topCountries, 'No location data yet', { isCountry: true })}
      ${table('Custom events', topEvents, 'No events yet')}
    </div>
  </div>
</body>
</html>`
}
