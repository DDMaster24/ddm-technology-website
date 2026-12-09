import Link from 'next/link'
import { CALENDAR_COPY, faqJsonLd, type PlannerLang } from '@/lib/planners-content'
import {
  FREE_CALENDAR_IMAGE,
  FREE_CALENDAR_PDF,
  PLANNER_PREVIEWS,
  ROUTES,
  TEACHA_PLANNER_URL,
} from '@/lib/planners'
import styles from './planners.module.css'

function DataTable({
  head,
  rows,
  total,
  caption,
}: {
  head: readonly string[]
  rows: readonly (readonly string[])[]
  total?: readonly string[]
  caption: string
}) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className="sr-only" style={{ position: 'absolute', left: -9999 }}>{caption}</caption>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join('|')}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
          ))}
          {total && (
            <tr className={styles.totalRow}>{total.map((c, i) => <td key={i}>{c}</td>)}</tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

/** The 2027 school calendar page, in English or Afrikaans. */
export default function CalendarPage({ lang }: { lang: PlannerLang }) {
  const t = CALENDAR_COPY[lang]
  const other: PlannerLang = lang === 'en' ? 'af' : 'en'

  return (
    <div lang={t.htmlLang} className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(t)) }}
      />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.langSwitch} aria-label={t.switchLabel}>
            <Link href={ROUTES[other]} hrefLang={other} lang={other} className={styles.langLink}>
              {t.switchTo}
            </Link>
          </nav>
          <p className={styles.badge}>{t.badge}</p>
          <h1 className={styles.title}>{t.h1}</h1>
          <p className={styles.lead}>{t.lead}</p>
          <div className={styles.facts}>
            {t.quickFacts.map((f) => (
              <div key={f.label} className={styles.fact}>
                <span className={styles.factValue}>{f.value}</span>
                <span className={styles.factLabel}>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.downloadCard}>
            <img
              src={FREE_CALENDAR_IMAGE}
              alt={t.downloadTitle}
              width={900}
              height={1275}
              loading="lazy"
              className={styles.downloadImg}
            />
            <div className={styles.downloadBody}>
              <h2 className={styles.h2}>{t.downloadTitle}</h2>
              <p className={styles.p}>{t.downloadText}</p>
              <a href={FREE_CALENDAR_PDF} download className="cta-button">
                {t.downloadCta}
              </a>
              <p className={styles.note}>{t.downloadNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.inner}>
          <h2 className={styles.h2}>{t.termsTitle}</h2>
          <p className={styles.p}>{t.termsIntro}</p>
          <DataTable head={t.termsHead} rows={t.terms} total={t.termsTotal} caption={t.termsTitle} />
          <p className={styles.note}>{t.termsNote}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <h2 className={styles.h2}>{t.adminTitle}</h2>
          <p className={styles.p}>{t.adminText}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.inner}>
          <h2 className={styles.h2}>{t.holidaysTitle}</h2>
          <p className={styles.p}>{t.holidaysIntro}</p>
          <DataTable head={t.holidaysHead} rows={t.holidays} caption={t.holidaysTitle} />
          <p className={styles.note}>{t.holidaysNote}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <h2 className={styles.h2}>{t.longTitle}</h2>
          <p className={styles.p}>{t.longIntro}</p>
          <DataTable head={t.longHead} rows={t.longWeekends} caption={t.longTitle} />
          <p className={styles.note}>{t.longNote}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className={styles.inner}>
          <h2 className={styles.h2}>{t.faqTitle}</h2>
          <div className={styles.faq}>
            {t.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className={styles.note}>{t.sourceNote}</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wide}>
          <div className={styles.promoGrid}>
            <img
              src={PLANNER_PREVIEWS[0].src}
              alt={PLANNER_PREVIEWS[0][t.previewAlt]}
              width={900}
              height={900}
              loading="lazy"
              className={styles.promoImg}
            />
            <div>
              <h2 className={styles.h2}>{t.promoTitle}</h2>
              <p className={styles.p}>{t.promoText}</p>
              <ul className={styles.bullets}>
                {t.promoBullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <p className={styles.price}>{t.promoPrice}</p>
              <a href={TEACHA_PLANNER_URL} target="_blank" rel="noopener noreferrer" className="cta-button">
                {t.promoCta}
              </a>
              <p className={styles.note}>{t.promoNote}</p>
            </div>
          </div>
          <div className={styles.thumbs}>
            {PLANNER_PREVIEWS.slice(1).map((p) => (
              <img key={p.src} src={p.src} alt={p[t.previewAlt]} width={900} height={900} loading="lazy" />
            ))}
          </div>
          <p className={styles.note}>
            <Link href={ROUTES.shop} className={styles.textLink}>{t.moreLink} →</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
