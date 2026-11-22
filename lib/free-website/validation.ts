// Checks for the free-website sign-up form. Shared by the browser (instant
// feedback) and the API route (the check that counts), so both always agree.
// No dependencies, so it adds almost nothing to the page's JavaScript.

export const ORG_TYPES = ['church', 'business', 'other'] as const
export const SITE_LANGUAGES = ['af', 'en', 'both'] as const
export type OrgType = (typeof ORG_TYPES)[number]
export type SiteLanguage = (typeof SITE_LANGUAGES)[number]

export const MAX_LENGTH = {
  name: 120,
  organisation: 160,
  email: 254,
  phone: 40,
  currentWebsite: 200,
  include: 3000,
} as const

/** Humans can't read the page and fill in the form faster than this. */
export const MIN_FILL_MS = 3000

/** Field order on the page; the first field with an error gets focus. */
export const FIELD_ORDER = [
  'name',
  'organisation',
  'type',
  'email',
  'phone',
  'currentWebsite',
  'include',
  'siteLanguage',
  'consent',
] as const
export type FieldName = (typeof FIELD_ORDER)[number]
export type FieldError = 'invalid' | 'tooLong'
export type FieldErrors = Partial<Record<FieldName, FieldError>>

export interface SignupInput {
  name: string
  organisation: string
  type: string
  email: string
  phone: string
  currentWebsite: string
  include: string
  siteLanguage: string
  consent: boolean
  marketing: boolean
}

export interface CleanSignup {
  name: string
  organisation: string
  type: OrgType
  email: string
  phone: string
  /** Full URL (https:// added if missing), or '' when left empty. */
  currentWebsite: string
  include: string
  siteLanguage: SiteLanguage
  consent: true
  marketing: boolean
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Same phone rules as the /start intake form (lib/intake/validation.ts).
const SA_PHONE = /^(?:\+27|0027|27|0)[1-9]\d{8}$/
const INTL_PHONE = /^\+[1-9]\d{7,14}$/

export function isValidPhone(input: string): boolean {
  const compact = input.replace(/[\s\-().]/g, '')
  return SA_PHONE.test(compact) || INTL_PHONE.test(compact)
}

/** "mychurch.co.za" -> "https://mychurch.co.za/". Returns null if it isn't a web address. */
export function normaliseWebsite(input: string): string | null {
  const value = input.trim()
  if (!value || /\s/.test(value)) return null
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`
  try {
    const url = new URL(withScheme)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname)) return null
    return url.href
  } catch {
    return null
  }
}

/** Turns untrusted JSON (or FormData values) into a SignupInput without throwing. */
export function toSignupInput(raw: Record<string, unknown>): SignupInput {
  const str = (key: string) => (typeof raw[key] === 'string' ? (raw[key] as string) : '')
  return {
    name: str('name'),
    organisation: str('organisation'),
    type: str('type'),
    email: str('email'),
    phone: str('phone'),
    currentWebsite: str('currentWebsite'),
    include: str('include'),
    siteLanguage: str('siteLanguage'),
    consent: raw.consent === true,
    marketing: raw.marketing === true,
  }
}

export function validateSignup(
  input: SignupInput,
): { ok: true; data: CleanSignup } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {}
  const v = {
    name: input.name.trim(),
    organisation: input.organisation.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    currentWebsite: input.currentWebsite.trim(),
    include: input.include.trim(),
  }

  const required = (field: keyof typeof v, ok = true) => {
    if (!v[field] || !ok) errors[field] = 'invalid'
    else if (v[field].length > MAX_LENGTH[field]) errors[field] = 'tooLong'
  }
  required('name')
  required('organisation')
  required('email', EMAIL_RE.test(v.email))
  required('phone', isValidPhone(v.phone))

  if (!(ORG_TYPES as readonly string[]).includes(input.type)) errors.type = 'invalid'
  if (!(SITE_LANGUAGES as readonly string[]).includes(input.siteLanguage)) errors.siteLanguage = 'invalid'

  let website = ''
  if (v.currentWebsite) {
    if (v.currentWebsite.length > MAX_LENGTH.currentWebsite) errors.currentWebsite = 'tooLong'
    else {
      const normalised = normaliseWebsite(v.currentWebsite)
      if (normalised) website = normalised
      else errors.currentWebsite = 'invalid'
    }
  }
  if (v.include.length > MAX_LENGTH.include) errors.include = 'tooLong'
  if (input.consent !== true) errors.consent = 'invalid'

  if (Object.keys(errors).length) return { ok: false, errors }
  return {
    ok: true,
    data: {
      ...v,
      currentWebsite: website,
      type: input.type as OrgType,
      siteLanguage: input.siteLanguage as SiteLanguage,
      consent: true,
      marketing: input.marketing === true,
    },
  }
}
