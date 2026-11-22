import 'server-only'
import { Resend } from 'resend'
import { NOTIFY_FROM, NOTIFY_TO } from '@/lib/intake/email'
import { CONSENT, COPY, type Lang, ROUTES, TERMS_VERSION } from './content'
import type { CleanSignup } from './validation'

export interface ConsentProof {
  pageLanguage: Lang
  receivedAt: Date
  ip: string
  userAgent: string
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const nl2br = (s: string) => esc(s).replace(/\r?\n/g, '<br>')

// Labels in the email are always English (it goes to DDM), the consent
// wording is quoted in the language the person actually saw.
const TYPE_LABEL = Object.fromEntries(COPY.en.form.typeOptions.map((o) => [o.value, o.label]))
const LANGUAGE_LABEL = Object.fromEntries(COPY.en.form.languageOptions.map((o) => [o.value, o.label]))

function formatSast(date: Date): string {
  return (
    new Intl.DateTimeFormat('en-ZA', {
      timeZone: 'Africa/Johannesburg',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date) + ' SAST'
  )
}

type Row = { label: string; text: string; html?: string }

function buildRows(data: CleanSignup, proof: ConsentProof) {
  const page = proof.pageLanguage === 'af' ? `${ROUTES.af} (Afrikaans page)` : `${ROUTES.en} (English page)`
  const request: Row[] = [
    { label: 'Full name', text: data.name },
    { label: 'Church or business name', text: data.organisation },
    { label: 'Type', text: TYPE_LABEL[data.type] ?? data.type },
    {
      label: 'Email address',
      text: data.email,
      html: `<a href="mailto:${esc(data.email)}" style="color:#1e40af;">${esc(data.email)}</a>`,
    },
    { label: 'Phone / WhatsApp', text: data.phone },
    {
      label: 'Current website',
      text: data.currentWebsite || '(none)',
      html: data.currentWebsite
        ? `<a href="${esc(data.currentWebsite)}" style="color:#1e40af;">${esc(data.currentWebsite)}</a>`
        : '<span style="color:#6b7280;">(none)</span>',
    },
    { label: 'Website language', text: LANGUAGE_LABEL[data.siteLanguage] ?? data.siteLanguage },
    {
      label: 'What should the website include?',
      text: data.include || '(left empty)',
      html: data.include ? nl2br(data.include) : '<span style="color:#6b7280;">(left empty)</span>',
    },
    { label: 'Signed up on', text: page },
  ]
  const consent: Row[] = [
    { label: 'POPIA consent', text: `YES. Ticked: "${CONSENT.popia[proof.pageLanguage]}"` },
    {
      label: 'Marketing consent',
      text: data.marketing
        ? `YES. Ticked: "${CONSENT.marketing[proof.pageLanguage]}"`
        : 'NO. The optional marketing box was not ticked.',
    },
    { label: 'Consent wording version', text: CONSENT.version },
    { label: 'Terms on the website', text: TERMS_VERSION },
    { label: 'Date and time received', text: `${formatSast(proof.receivedAt)} (${proof.receivedAt.toISOString()})` },
    { label: 'IP address', text: proof.ip },
    { label: 'Browser', text: proof.userAgent },
  ]
  return { request, consent }
}

function rowsHtml(rows: Row[]): string {
  return rows
    .map(
      (r) => `
        <tr><td style="padding:10px 0 2px;font-size:13px;color:#6b7280;">${esc(r.label)}</td></tr>
        <tr><td style="padding:0 0 10px;font-size:15px;color:#111827;border-bottom:1px solid #e5e7eb;word-break:break-word;">${r.html ?? nl2br(r.text)}</td></tr>`,
    )
    .join('')
}

export function buildFreeWebsiteEmail(data: CleanSignup, proof: ConsentProof) {
  const { request, consent } = buildRows(data, proof)
  const subject = `Free website request: ${data.organisation.replace(/[\r\n]+/g, ' ')} (${TYPE_LABEL[data.type]})`

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:24px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:12px;padding:24px 28px;">
  <tr><td style="font-size:22px;font-weight:700;color:#111827;">New free website request</td></tr>
  <tr><td style="font-size:15px;color:#374151;padding-top:4px;">${esc(data.organisation)} · Black Friday Free Website offer</td></tr>
  <tr><td style="padding:24px 0 4px;font-size:18px;font-weight:700;color:#111827;">Request</td></tr>
  <tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rowsHtml(request)}</table></td></tr>
  <tr><td style="padding:28px 0 4px;font-size:18px;font-weight:700;color:#111827;">Proof of consent (POPIA)</td></tr>
  <tr><td style="font-size:13px;color:#6b7280;padding-bottom:4px;">Keep this email. It shows that this person asked to be contacted.</td></tr>
  <tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rowsHtml(consent)}</table></td></tr>
  <tr><td style="padding-top:20px;font-size:13px;color:#6b7280;">Press Reply to answer ${esc(data.name)} directly.</td></tr>
</table>
</td></tr>
</table>
</body></html>`

  const text = [
    'NEW FREE WEBSITE REQUEST',
    '',
    ...request.map((r) => `${r.label}: ${r.text}`),
    '',
    'PROOF OF CONSENT (POPIA). Keep this email.',
    ...consent.map((r) => `${r.label}: ${r.text}`),
  ].join('\n')

  return { subject, html, text }
}

export async function sendFreeWebsiteEmail(data: CleanSignup, proof: ConsentProof): Promise<void> {
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error('RESEND_API_KEY is not set')
  const { subject, html, text } = buildFreeWebsiteEmail(data, proof)
  const { error } = await new Resend(key).emails.send({
    from: NOTIFY_FROM,
    to: [NOTIFY_TO],
    replyTo: data.email,
    subject,
    html,
    text,
  })
  if (error) throw new Error(`Resend error: ${error.name}: ${error.message}`)
}
