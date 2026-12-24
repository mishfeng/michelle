// Small, dependency-free UA parser — only coarse enough for "basic
// browser/OS info" in analytics, not a full device-detection library.
// Order matters: Edge/Opera before Chrome (they also contain "Chrome" in
// their UA string), Chrome before Safari (same reason).
const BROWSER_RULES = [
  ['Edge', /Edg\//],
  ['Opera', /OPR\//],
  ['Chrome', /Chrome\//],
  ['Firefox', /Firefox\//],
  ['Safari', /Version\/.*Safari\//],
]

const OS_RULES = [
  ['iOS', /iPhone|iPad|iPod/],
  ['Android', /Android/],
  ['Windows', /Windows/],
  ['macOS', /Macintosh|Mac OS X/],
  ['Linux', /Linux/],
]

function match(uaString, rules) {
  for (const [name, regex] of rules) {
    if (regex.test(uaString)) return name
  }
  return 'unknown'
}

export function parseUA(uaString) {
  if (!uaString) return { browser: 'unknown', os: 'unknown' }
  return { browser: match(uaString, BROWSER_RULES), os: match(uaString, OS_RULES) }
}
