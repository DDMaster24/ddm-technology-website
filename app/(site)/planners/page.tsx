import type { Metadata } from 'next'
import Link from 'next/link'
import {
  FREE_CALENDAR_IMAGE,
  FREE_CALENDAR_PDF,
  PLANNER_PRODUCT,
  ROUTES,
  SITE_URL,
  TEACHA_PLANNER_URL,
  TEACHA_STORE_URL,
} from '@/lib/planners'
import styles from '../_planners/planners.module.css'

const title = 'DDM Planners: Printable Planners for SA Teachers'
const description =
  'Printable 2027 planners for South African teachers and families. Bilingual Teacher Planner (English & Afrikaans) plus a free 2027 school calendar.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: ROUTES.shop },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}${ROUTES.shop}`,
    locale: 'en_ZA',
    type: 'website',
    siteName: 'DDM Technology',
    images: [{ url: `${SITE_URL}/planners/cover.webp`, width: 900, height: 900, alt: PLANNER_PRODUCT.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${SITE_URL}/planners/cover.webp`],
  },
}

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: PLANNER_PRODUCT.name,
  description:
    'Printable bilingual (English and Afrikaans) 2027 teacher planner for South African schools: year view, term overviews, monthly calendars, 42 weekly planners, class list, register, marks record and more. Includes an editable Excel file.',
  image: `${SITE_URL}${PLANNER_PRODUCT.image}`,
  brand: { '@type': 'Brand', name: 'DDM Technology' },
  offers: {
    '@type': 'Offer',
    url: PLANNER_PRODUCT.url,
    price: String(PLANNER_PRODUCT.priceZAR),
    priceCurrency: 'ZAR',
    availability: 'https://schema.org/InStock',
    seller: { '@type': 'Organization', name: 'DDM Technology' },
  },
}

export default function PlannersPage() {
  return (
    <div lang="en-ZA" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.badge}>Printable · English &amp; Afrikaans</p>
          <h1 className={styles.title}>DDM Planners – printable planners for South African teachers &amp; families</h1>
          <p className={styles.lead}>
            Planners built around the South African school year, with the 2027 term dates and public holidays already in place.
            Download, print and start the year organised.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wide}>
          <div className={styles.cards}>
            <article className={styles.card}>
              <img src={PLANNER_PRODUCT.image} alt="2027 Teacher Planner, English and Afrikaans covers" width={900} height={900} />
              <div className={styles.cardBody}>
                <span className={styles.tag}>New for 2027</span>
                <h3>{PLANNER_PRODUCT.name}</h3>
                <p>
                  78 pages in each language: year view, 4 term overviews, 12 monthly calendars, 42 weekly planners, class list,
                  register, marks for 4 terms, parent contact log and more. Editable Excel file included.
                </p>
                <p><strong>R{PLANNER_PRODUCT.priceZAR}</strong> · instant digital download</p>
                <div className={styles.cardActions}>
                  <a href={TEACHA_PLANNER_URL} target="_blank" rel="noopener noreferrer" className="cta-button">
                    Get it on Teacha!
                  </a>
                </div>
              </div>
            </article>

            <article className={styles.card}>
              <img src={FREE_CALENDAR_IMAGE} alt="Free 2027 school calendar for South Africa" width={900} height={1275} loading="lazy" />
              <div className={styles.cardBody}>
                <span className={styles.tag}>Free</span>
                <h3>Free 2027 School Calendar (PDF)</h3>
                <p>
                  The official 2027 term dates, school days and public holidays on one printable page. Also in Afrikaans:
                  Skoolkalender 2027.
                </p>
                <div className={styles.cardActions}>
                  <a href={FREE_CALENDAR_PDF} download className="cta-button">Download free PDF</a>
                  <Link href={ROUTES.en} className={styles.textLink}>Term dates &amp; holidays</Link>
                  <Link href={ROUTES.af} className={styles.textLink} hrefLang="af" lang="af">Skoolkalender 2027</Link>
                </div>
              </div>
            </article>
          </div>
          <p className={styles.note}>
            Planners are sold on Teacha!. <a href={TEACHA_STORE_URL} target="_blank" rel="noopener noreferrer" className={styles.textLink}>Visit our Teacha! store</a>.
          </p>
        </div>
      </section>
    </div>
  )
}
