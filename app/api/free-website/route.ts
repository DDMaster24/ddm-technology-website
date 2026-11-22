import { NextResponse } from 'next/server'
import { sendFreeWebsiteEmail } from '@/lib/free-website/email'
import { checkRateLimit } from '@/lib/free-website/rate-limit'
import { MIN_FILL_MS, toSignupInput, validateSignup } from '@/lib/free-website/validation'

// POST /api/free-website
// Receives the Black Friday free-website sign-up form (English and Afrikaans
// pages) and emails it, with proof of consent, to DDM. Nothing is stored.
// Uses the same Resend setup as the /start intake form (RESEND_API_KEY).

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_BODY_BYTES = 32 * 1024

type ErrorCode = 'rate_limited' | 'too_large' | 'bad_request' | 'too_fast' | 'invalid' | 'server'

function fail(code: ErrorCode, status: number, extra: Record<string, unknown> = {}, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, code, ...extra }, { status, headers })
}

/** The visitor's IP. ddmtech.co.za sits behind Cloudflare, which passes it in cf-connecting-ip. */
function clientIp(request: Request): string {
  const h = request.headers
  return (
    h.get('cf-connecting-ip')?.trim() ||
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    h.get('x-real-ip')?.trim() ||
    'unknown'
  )
}

export async function POST(request: Request) {
  const ip = clientIp(request)

  const limit = checkRateLimit(ip)
  if (!limit.allowed) {
    return fail('rate_limited', 429, {}, { 'Retry-After': String(limit.retryAfterSeconds) })
  }

  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return fail('too_large', 413)
  }

  let body: Record<string, unknown>
  try {
    const text = await request.text()
    if (text.length > MAX_BODY_BYTES) return fail('too_large', 413)
    const parsed: unknown = JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object')
    body = parsed as Record<string, unknown>
  } catch {
    return fail('bad_request', 400)
  }

  // Honeypot: people never see this field, bots fill it in. Pretend it worked.
  if (typeof body.company_website === 'string' && body.company_website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  // Filled in faster than a person could read the page.
  const elapsedMs = typeof body.elapsedMs === 'number' ? body.elapsedMs : NaN
  if (!Number.isFinite(elapsedMs) || elapsedMs < MIN_FILL_MS) {
    return fail('too_fast', 400)
  }

  const pageLanguage = body.pageLanguage === 'af' ? 'af' : body.pageLanguage === 'en' ? 'en' : null
  if (!pageLanguage) return fail('bad_request', 400)

  const result = validateSignup(toSignupInput(body))
  if (!result.ok) {
    return fail('invalid', 400, { fieldErrors: result.errors })
  }

  try {
    await sendFreeWebsiteEmail(result.data, {
      pageLanguage,
      receivedAt: new Date(),
      ip,
      userAgent: (request.headers.get('user-agent') ?? 'unknown').slice(0, 400),
    })
  } catch (error) {
    // The email is the only record of the request, so the visitor must know it failed.
    console.error('[free-website] Sending the request email failed', error)
    return fail('server', 502)
  }

  return NextResponse.json({ ok: true })
}
