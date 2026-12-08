// Accepts any address ending in @ac.bd, including institutional subdomains
// such as student@iiuc.ac.bd or name@cse.iiuc.ac.bd.
const INSTITUTIONAL_EMAIL = /^[^\s@]+@(?:[a-z0-9-]+\.)*ac\.bd$/i

export function isInstitutionalEmail(email = '') {
  return INSTITUTIONAL_EMAIL.test(String(email).trim())
}

export function isAllowedUser(user) {
  return Boolean(user && user.emailVerified && isInstitutionalEmail(user.email || ''))
}
