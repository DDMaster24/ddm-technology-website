import 'server-only'

// Simple in-memory rate limit: each IP address may send the form at most
// MAX_REQUESTS times per WINDOW_MS. It lives in the memory of one server
// instance, so it is a speed bump for bots, not a hard guarantee: Vercel can
// run several instances, and a restart clears it. Good enough for a sign-up
// form; for anything stricter use Vercel Firewall rate limiting.

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const MAX_TRACKED_IPS = 5000

const hits = new Map<string, number[]>()

export function checkRateLimit(ip: string, now = Date.now()): { allowed: boolean; retryAfterSeconds: number } {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent)
    return { allowed: false, retryAfterSeconds: Math.ceil((recent[0] + WINDOW_MS - now) / 1000) }
  }
  recent.push(now)
  hits.set(ip, recent)

  if (hits.size > MAX_TRACKED_IPS) {
    hits.forEach((times, key) => {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
    })
  }
  return { allowed: true, retryAfterSeconds: 0 }
}
