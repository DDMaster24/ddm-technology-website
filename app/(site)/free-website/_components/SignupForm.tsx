'use client'

import { type FormEvent, useEffect, useRef, useState } from 'react'
import { CheckCircleIcon } from '@/components/Icons'
import { type FormCopy, type Lang, ROUTES } from '@/lib/free-website/content'
import {
  FIELD_ORDER,
  type FieldErrors,
  type FieldName,
  MAX_LENGTH,
  toSignupInput,
  validateSignup,
} from '@/lib/free-website/validation'
import styles from './free-website.module.css'

type Status = 'idle' | 'sending' | 'success'

// Nothing typed here is saved in the browser: no cookies, no local storage,
// and the form is never submitted as a GET (which would put it in the URL).
export default function SignupForm({ lang, copy }: { lang: Lang; copy: FormCopy }) {
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)
  const mountedAt = useRef(0)
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    mountedAt.current = Date.now()
    setReady(true)
  }, [])

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const id = (field: string) => `fw-${field}`
  const errorId = (field: string) => `fw-${field}-error`

  function errorText(field: FieldName): string | null {
    const code = errors[field]
    if (!code) return null
    if (code === 'tooLong' && field in MAX_LENGTH) {
      return copy.errors.tooLong.replace('{max}', String(MAX_LENGTH[field as keyof typeof MAX_LENGTH]))
    }
    // 'include' is optional and only ever too long, handled above.
    return field === 'include' ? null : copy.errors[field]
  }

  function focusField(field: FieldName) {
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)
    el?.focus()
  }

  function showErrors(next: FieldErrors) {
    setErrors(next)
    setMessage(copy.errors.summary)
    const first = FIELD_ORDER.find((f) => next[f])
    if (first) focusField(first)
  }

  function clearError(name: string) {
    if (name in errors) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name as FieldName]
        return next
      })
    }
  }

  function readForm(form: HTMLFormElement) {
    const fd = new FormData(form)
    const raw: Record<string, unknown> = {}
    for (const key of ['name', 'organisation', 'type', 'email', 'phone', 'currentWebsite', 'include', 'siteLanguage']) {
      raw[key] = fd.get(key) ?? ''
    }
    raw.consent = fd.get('consent') === 'yes'
    raw.marketing = fd.get('marketing') === 'yes'
    return { raw, honeypot: String(fd.get('company_website') ?? '') }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const { raw, honeypot } = readForm(e.currentTarget)

    const check = validateSignup(toSignupInput(raw))
    if (!check.ok) {
      showErrors(check.errors)
      return
    }

    setErrors({})
    setMessage(null)
    setStatus('sending')
    try {
      const res = await fetch(ROUTES.api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...raw,
          pageLanguage: lang,
          company_website: honeypot,
          elapsedMs: Date.now() - mountedAt.current,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; fieldErrors?: FieldErrors }
      if (res.ok && data.ok) {
        formRef.current?.reset()
        setStatus('success')
        return
      }
      setStatus('idle')
      if (data.code === 'invalid' && data.fieldErrors) showErrors(data.fieldErrors)
      else {
        setMessage(
          data.code === 'too_fast'
            ? copy.errors.tooFast
            : data.code === 'rate_limited'
              ? copy.errors.rateLimited
              : copy.errors.server,
        )
        alertRef.current?.focus()
      }
    } catch {
      setStatus('idle')
      setMessage(copy.errors.server)
      alertRef.current?.focus()
    }
  }

  if (status === 'success') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className={styles.success}>
        <span className={styles.successIcon} aria-hidden="true">
          <CheckCircleIcon />
        </span>
        <h3>{copy.successTitle}</h3>
        <p>{copy.success}</p>
      </div>
    )
  }

  const describedBy = (field: FieldName, extra?: string) =>
    [errors[field] ? errorId(field) : null, extra].filter(Boolean).join(' ') || undefined

  const fieldError = (field: FieldName) => {
    const text = errorText(field)
    return text ? (
      <p id={errorId(field)} className={styles.fieldError}>
        {text}
      </p>
    ) : null
  }

  const req = (
    <span className={styles.req} aria-hidden="true">
      {' *'}
    </span>
  )

  return (
    <form
      ref={formRef}
      method="post"
      action={ROUTES.api}
      noValidate
      onSubmit={onSubmit}
      onChange={(e) => clearError((e.target as HTMLInputElement).name)}
      className={styles.form}
    >
      <div
        ref={alertRef}
        tabIndex={-1}
        role="alert"
        className={message ? styles.formAlert : undefined}
      >
        {message}
      </div>

      <p className={styles.requiredNote}>{copy.requiredNote}</p>

      <div className={styles.fieldGrid}>
        <div className="form-group">
          <label htmlFor={id('name')}>
            {copy.name}
            {req}
          </label>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={MAX_LENGTH.name}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
          />
          {fieldError('name')}
        </div>

        <div className="form-group">
          <label htmlFor={id('organisation')}>
            {copy.organisation}
            {req}
          </label>
          <input
            id={id('organisation')}
            name="organisation"
            type="text"
            autoComplete="organization"
            required
            maxLength={MAX_LENGTH.organisation}
            aria-invalid={!!errors.organisation}
            aria-describedby={describedBy('organisation')}
          />
          {fieldError('organisation')}
        </div>

        <fieldset
          className={`${styles.choiceGroup} ${styles.full} ${errors.type ? styles.choiceInvalid : ''}`}
          aria-describedby={describedBy('type')}
        >
          <legend>
            {copy.type}
            {req}
          </legend>
          <div className={styles.pills}>
            {copy.typeOptions.map((o) => (
              <label key={o.value} className={styles.pill}>
                <input type="radio" name="type" value={o.value} required />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
          {fieldError('type')}
        </fieldset>

        <div className="form-group">
          <label htmlFor={id('email')}>
            {copy.email}
            {req}
          </label>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={MAX_LENGTH.email}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
          />
          {fieldError('email')}
        </div>

        <div className="form-group">
          <label htmlFor={id('phone')}>
            {copy.phone}
            {req}
          </label>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder={copy.phonePlaceholder}
            required
            maxLength={MAX_LENGTH.phone}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone')}
          />
          {fieldError('phone')}
        </div>

        <div className={`form-group ${styles.full}`}>
          <label htmlFor={id('currentWebsite')}>{copy.currentWebsite}</label>
          <input
            id={id('currentWebsite')}
            name="currentWebsite"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder={copy.currentWebsitePlaceholder}
            maxLength={MAX_LENGTH.currentWebsite}
            aria-invalid={!!errors.currentWebsite}
            aria-describedby={describedBy('currentWebsite')}
          />
          {fieldError('currentWebsite')}
        </div>

        <div className={`form-group ${styles.full}`}>
          <label htmlFor={id('include')}>{copy.include}</label>
          <textarea
            id={id('include')}
            name="include"
            rows={4}
            placeholder={copy.includePlaceholder}
            maxLength={MAX_LENGTH.include}
            aria-invalid={!!errors.include}
            aria-describedby={describedBy('include')}
          />
          {fieldError('include')}
        </div>

        <fieldset
          className={`${styles.choiceGroup} ${styles.full} ${errors.siteLanguage ? styles.choiceInvalid : ''}`}
          aria-describedby={describedBy('siteLanguage')}
        >
          <legend>
            {copy.siteLanguage}
            {req}
          </legend>
          <div className={styles.pills}>
            {copy.languageOptions.map((o) => (
              <label key={o.value} className={styles.pill}>
                <input
                  type="radio"
                  name="siteLanguage"
                  value={o.value}
                  defaultChecked={o.value === lang}
                  required
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
          {fieldError('siteLanguage')}
        </fieldset>

        {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor={id('company_website')}>{copy.honeypotLabel}</label>
          <input id={id('company_website')} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className={`${styles.checkRow} ${styles.full}`}>
          <input
            id={id('consent')}
            name="consent"
            type="checkbox"
            value="yes"
            required
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy('consent')}
          />
          <div>
            <label htmlFor={id('consent')}>
              {copy.consent.before}
              <a href={ROUTES.privacy} target="_blank" rel="noopener">
                {copy.consent.link}
              </a>
              {copy.consent.after}
              {req}
            </label>
            <a className={styles.termsLink} href={ROUTES.terms} target="_blank" rel="noopener" hrefLang="en">
              {copy.termsLink}
            </a>
            {fieldError('consent')}
          </div>
        </div>

        <div className={`${styles.checkRow} ${styles.full}`}>
          <input id={id('marketing')} name="marketing" type="checkbox" value="yes" />
          <label htmlFor={id('marketing')}>{copy.marketing}</label>
        </div>
      </div>

      <button type="submit" className={`cta-button ${styles.submit}`} disabled={!ready || status === 'sending'}>
        {status === 'sending' ? copy.sending : copy.submit}
      </button>
    </form>
  )
}
