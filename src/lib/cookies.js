// Single source of truth for cookie attributes across the site — every cookie
// (consent decision, visitor/session ids, owner exclusion) goes through these
// so `SameSite`/conditional `Secure` logic only lives in one place.
export function setCookie(name, value, maxAgeSeconds) {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax${secure}`
}

export function getCookie(name) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

export function deleteCookie(name) {
  setCookie(name, '', 0)
}
