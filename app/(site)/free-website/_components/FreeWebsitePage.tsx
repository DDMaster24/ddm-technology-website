import Link from 'next/link'
import { ArrowRightIcon, CheckCircleIcon, GlobeIcon } from '@/components/Icons'
import { COPY, EXAMPLES, type Lang, ROUTES } from '@/lib/free-website/content'
import SignupForm from './SignupForm'
import styles from './free-website.module.css'

const LANGS: { lang: Lang; label: string; name: string }[] = [
  { lang: 'en', label: 'EN', name: 'English' },
  { lang: 'af', label: 'AF', name: 'Afrikaans' },
]

const MinusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
)

const ExternalIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

/** The Black Friday free-website landing page, in English or Afrikaans. */
export default function FreeWebsitePage({ lang }: { lang: Lang }) {
  const t = COPY[lang]

  return (
    <div lang={lang} className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.langSwitch} aria-label={t.langSwitchLabel}>
            {LANGS.map((l) =>
              l.lang === lang ? (
                <span key={l.lang} className={styles.langActive} aria-current="page" title={l.name}>
                  {l.label}
                  <span className={styles.srOnly}> ({l.name})</span>
                </span>
              ) : (
                <Link
                  key={l.lang}
                  href={ROUTES[l.lang]}
                  hrefLang={l.lang}
                  lang={l.lang}
                  className={styles.langLink}
                  title={l.name}
                >
                  {l.label}
                  <span className={styles.srOnly}> ({l.name})</span>
                </Link>
              ),
            )}
          </nav>

          <p className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            {t.badge}
          </p>
          <h1 className={styles.heroTitle}>
            {t.heroTitle}
            <span className={`${styles.heroAccent} gradient-text`}>{t.heroAccent}</span>
          </h1>
          <p className={styles.heroLead}>{t.heroLead}</p>
          <div className={styles.heroCtas}>
            <a href={`#${t.ids.form}`} className="cta-button">
              {t.heroCta}
              <ArrowRightIcon />
            </a>
            <a href={`#${t.ids.examples}`} className={styles.ghostButton}>
              {t.heroCta2}
            </a>
          </div>
          <p className={styles.heroNote}>{t.heroNote}</p>
        </div>
      </section>

      {/* How it works */}
      <section className={styles.section}>
        <div className="container">
          <h2 className="section-title">{t.stepsTitle}</h2>
          <ol className={styles.steps}>
            {t.steps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Included and price */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={`container ${styles.offerGrid}`}>
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>{t.includedTitle}</h2>
            <ul className={styles.checkList}>
              {t.included.map((item) => (
                <li key={item}>
                  <span className={styles.iconYes} aria-hidden="true">
                    <CheckCircleIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <h2 className={`${styles.cardTitle} ${styles.cardTitleSpaced}`}>{t.excludedTitle}</h2>
            <ul className={styles.checkList}>
              {t.excluded.map((item) => (
                <li key={item}>
                  <span className={styles.iconNo} aria-hidden="true">
                    <MinusIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.priceCard}>
            <h2 className={styles.priceTitle}>{t.priceTitle}</h2>
            <p className={styles.priceLine}>
              <span className={styles.priceAmount}>{t.priceAmount}</span>
              <span className={styles.pricePer}>{t.pricePer}</span>
            </p>
            <p className={styles.priceSub}>{t.priceSub}</p>
            <ul className={styles.pricePoints}>
              {t.pricePoints.map((point) => (
                <li key={point}>
                  <span className={styles.iconYes} aria-hidden="true">
                    <CheckCircleIcon />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <a href={`#${t.ids.form}`} className={`cta-button ${styles.priceCta}`}>
              {t.heroCta}
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section id={t.ids.examples} className={`${styles.section} ${styles.anchor}`}>
        <div className="container">
          <h2 className="section-title">{t.examplesTitle}</h2>
          <ul className={styles.examples}>
            {EXAMPLES.map((ex) => (
              <li key={ex.url}>
                <a href={ex.url} target="_blank" rel="noopener" className={styles.exampleCard}>
                  <span className={styles.exampleIcon} aria-hidden="true">
                    <GlobeIcon />
                  </span>
                  <span className={styles.exampleName}>{ex.name}</span>
                  <span className={styles.exampleHost}>{new URL(ex.url).host}</span>
                  <span className={styles.exampleVisit}>
                    {t.examplesVisit}
                    <ExternalIcon />
                    <span className={styles.srOnly}> {t.opensInNewTab}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={`container ${styles.narrow}`}>
          <h2 className="section-title">{t.faqTitle}</h2>
          <div className={styles.faq}>
            {t.faq.map((item) => (
              <details key={item.q} className={styles.faqItem}>
                <summary>
                  <span>{item.q}</span>
                  <svg className={styles.chevron} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Sign-up form */}
      <section id={t.ids.form} className={`${styles.section} ${styles.anchor}`}>
        <div className={`container ${styles.formContainer}`}>
          <h2 className="section-title">{t.form.title}</h2>
          <p className={styles.formLead}>{t.form.lead}</p>
          <div className={`contact-form ${styles.formCard}`}>
            <SignupForm lang={lang} copy={t.form} />
          </div>
        </div>
      </section>

      {/* Offer fine print */}
      <aside className={styles.finePrint}>
        <p>{t.finePrint}</p>
        <p>
          <Link href={ROUTES.terms} hrefLang="en">
            {t.termsLink}
          </Link>
          <span aria-hidden="true"> · </span>
          <Link href={ROUTES.privacy}>{t.privacyLink}</Link>
        </p>
      </aside>
    </div>
  )
}
