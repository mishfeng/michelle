// Simplest viable "auth-protected" for a single-maintainer dashboard: HTTP
// Basic Auth checked against one shared secret. The username half is
// accepted as-is and never checked — deliberate simplification, documented
// here rather than left implicit.
export function checkBasicAuth(request, env) {
  const header = request.headers.get('Authorization')
  if (!header || !header.startsWith('Basic ')) return false
  let decoded
  try {
    decoded = atob(header.slice('Basic '.length))
  } catch {
    return false
  }
  const separatorIndex = decoded.indexOf(':')
  if (separatorIndex === -1) return false
  const password = decoded.slice(separatorIndex + 1)
  return password === env.DASHBOARD_PASSWORD
}
