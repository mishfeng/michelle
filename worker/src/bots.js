// Authoritative, server-side bot filter — the frontend's own localhost/
// webdriver checks can be bypassed, so every write re-validates here too.
const BOT_UA_REGEX =
  /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|twitterbot|linkedinbot|ahrefsbot|semrushbot|mj12bot|dotbot|petalbot|bytespider|applebot|discordbot|slackbot|whatsapp|headlesschrome|puppeteer|playwright|phantomjs|curl|wget|python-requests|go-http-client|scrapy/i

export function isBotUA(ua) {
  if (!ua) return true
  return BOT_UA_REGEX.test(ua)
}
