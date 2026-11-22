import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { CONTACT, OFFER_END, PRICES, ROUTES, TERMS_VERSION } from '@/lib/free-website/content'
import styles from './terms.module.css'

// Terms & Conditions for the Black Friday Free Website offer.
// Source: "Black Friday Free Website - Terms & Conditions.docx" (22 Nov 2026).
// The doc's "For the lawyer to double-check" section is internal and is not shown.
// Only change from the doc: clause 8.6 points to the existing privacy policy at
// /policies (ddmtech.co.za/privaatheid does not exist).

export const metadata: Metadata = {
  title: 'Free Website Offer: Terms & Conditions',
  description: `Terms and conditions for the DDM Technology Black Friday Free Website offer: free build, ${PRICES.monthly} per month hosting, month-to-month.`,
  alternates: { canonical: ROUTES.terms },
}

const P = PRICES

const Email = () => <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>

const SUMMARY: [string, string][] = [
  ['Website build', `Free: up to ${P.maxPages} pages, mobile-friendly, 1 round of changes before launch`],
  ['Monthly fee', `${P.monthly} per month (domain, hosting, SSL, keeping the site online). DDM is not VAT-registered, so no VAT is added`],
  ['Contract', "Month-to-month. Cancel with 1 calendar month's written notice"],
  ['Extra work after launch', `${P.hourly} per hour, quoted before we start`],
  ['Email mailboxes', `Not included. Available at ${P.mailbox} per mailbox per month`],
  ['Late payment', "Reminder first. Site suspended if a month stays unpaid. Website and domain deleted after 3 months unpaid, with 14 days' final notice"],
  ['Domain', `Registered and held by DDM while the service is active. Transfer to your name on request once your account is paid up (${P.domainTransfer} admin fee)`],
  ['Ownership', 'You own your content (text, logo, photos). DDM owns the website design and code'],
  ['Offer valid', `Website requests received by ${OFFER_END.en}`],
]

type Clause = ReactNode | { text: ReactNode; list: ReactNode[] }

const SECTIONS: { title: string; clauses: Clause[] }[] = [
  {
    title: 'The service',
    clauses: [
      'We design and build a website for you, connect it to a domain name, host it and keep it online for as long as the monthly fee is paid.',
      `The offer applies to website requests we receive by ${OFFER_END.en}. We may limit how many websites we build at one time, and we will tell you if there is a waiting period.`,
      "Before you commit, we build a preview of your website and send you the link. The preview costs nothing and you are under no obligation. If you don't want the website, tell us and we delete the preview.",
    ],
  },
  {
    title: 'What "free" includes and excludes',
    clauses: [
      `"Free" means we charge nothing to design and build the website. The website runs only while the ${P.monthly} monthly fee (section 3) is paid. There are no other costs unless you ask for extra work.`,
      {
        text: 'The free build includes:',
        list: [
          `up to ${P.maxPages} pages;`,
          'a design that works on phones, tablets and computers;',
          '1 round of changes before launch (one list of changes, sent to us together);',
          'setting up your domain name, hosting and SSL certificate (the padlock in the browser);',
          'a contact page with your details and map location.',
        ],
      },
      {
        text: `The free build does not include the following. We quote for these, or charge ${P.hourly} per hour:`,
        list: [
          `more than ${P.maxPages} pages;`,
          'a second round of changes before launch, or any changes after launch;',
          'writing your text, taking photos or designing a logo;',
          `email mailboxes (${P.mailbox} per mailbox per month);`,
          'online shops, payments, bookings, member logins, or forms that store personal information;',
          'moving content from an existing website;',
          'photos, fonts or other material that carries a licence fee.',
        ],
      },
      'We always tell you the price and get your approval before we do extra work.',
    ],
  },
  {
    title: 'Monthly fee and payment',
    clauses: [
      `The monthly fee is ${P.monthly}. It covers domain registration and renewal, hosting, the SSL certificate, security updates and keeping your website online.`,
      'DDM is not registered for VAT, so no VAT is added. If we register for VAT later, we will give you notice under section 12 before anything changes.',
      'We send the first invoice on the day your website goes live. That first invoice is for the rest of that month, pro rata. After that we invoice on the 1st of every month, in advance.',
      'Pay within 7 days of the invoice date by EFT or debit order, using the invoice number as your reference.',
    ],
  },
  {
    title: 'Non-payment, suspension and deletion',
    clauses: [
      'If an invoice is not paid by its due date, we send you a reminder.',
      "If it is still unpaid 14 days after the due date, we give you 7 days' written notice by email or WhatsApp. If it is still unpaid after that notice, we suspend your hosting and your website goes offline.",
      'Once you pay everything owed, we put your website back online within 2 business days. There is no reconnection fee.',
      'If any invoice stays unpaid for 3 months after its due date, we send you a final written notice. If it is not paid within 14 days of that notice, we delete your website and let the domain name lapse. Someone else may then register that domain. A deleted website cannot be recovered.',
      'Before we delete anything, you may ask for a copy of the content you gave us (text and images). We send it within 5 business days.',
      'Deleting the website does not cancel what you owe. Unpaid amounts remain payable.',
    ],
  },
  {
    title: 'Domain name ownership and transfer',
    clauses: [
      'While your service is active, we register your domain name (for example yourchurch.co.za) in the name of DDM Technology (Pty) Ltd. We manage its renewals and settings.',
      'We register and keep the domain for your use only. While your account is paid up, we will not sell it, use it for anyone else, or point it anywhere other than your website.',
      `Once your account is fully paid, you may ask us at any time to transfer the domain into your own name, also when you cancel. The admin fee is ${P.domainTransfer} once-off. We start the transfer within 5 business days of receiving payment. Any fee charged by the domain registry or your new provider is for your account.`,
      'If you cancel without asking for a transfer, or your account is deleted under section 4.4, we may let the domain lapse.',
      `If you already own a domain name, it stays in your name. We only manage its settings, and the monthly fee stays ${P.monthly}.`,
    ],
  },
  {
    title: 'Ownership of code, design and content',
    clauses: [
      'Your content is yours. Text, logos, photos, videos and other material you give us remain your property. You give us permission to use them on your website and to make backup copies while the service runs.',
      'The design and code belong to DDM. We own the design, layout, code, templates and software we use to build and run your website. While the fee is paid, you may use them as your website. That right ends when the service ends.',
      `If you want to move the website to another host, you may buy the design and code from us for a once-off fee of ${P.buyout}. After payment, we hand over the website files and you may use them for your own website.`,
      'We place a small "Website by DDM Technology" credit in the footer. We may show your website in our portfolio unless you ask us not to.',
    ],
  },
  {
    title: 'Your responsibilities',
    clauses: [
      'Send us your content within 30 days of our request. If we receive nothing within 60 days, we may close your request.',
      'Make sure you have the right to use everything you send us (photos, logos, text, music). You are responsible if you use material that belongs to someone else.',
      "Your content must be lawful. No hate speech, defamation, illegal material or anything that infringes someone's rights.",
      'Name one person who may approve the preview and request changes, and keep your contact details up to date.',
      `Check the preview carefully before you approve it. After launch, changes are billed at ${P.hourly} per hour.`,
      'If your website collects personal information from visitors (for example through a form), you are responsible for how you use that information under POPIA.',
    ],
  },
  {
    title: 'Privacy (POPIA)',
    clauses: [
      'We use the information you give us (names, email addresses, phone numbers and organisation details) to build and run your website, invoice you and contact you about your service.',
      'We do not sell your information. We share it only with service providers we need to run your service, such as our hosting provider, domain registrar and invoicing system. Some of them store data outside South Africa. We only use providers that protect personal information to a standard similar to POPIA.',
      'If your website collects personal information from your visitors or members, you are the responsible party and we act as your operator. We process that information only on your instructions, keep it secure, and tell you promptly if we suspect a breach.',
      'We send you marketing only if you agreed to it. You can opt out at any time.',
      <>
        You may ask to see, correct or delete your personal information by emailing <Email />. Our Information
        Officer is Darius Schutte. You may also complain to the Information Regulator at{' '}
        <a href="https://inforegulator.org.za" target="_blank" rel="noopener">
          inforegulator.org.za
        </a>
        .
      </>,
      <>
        Our full privacy policy is at <Link href={ROUTES.privacy}>ddmtech.co.za/policies</Link>.
      </>,
    ],
  },
  {
    title: 'Cancellation',
    clauses: [
      'The service runs month to month. You may cancel at any time by giving one calendar month\'s written notice by email or WhatsApp. The fee for the notice month is payable.',
      'If you signed up after we contacted you by phone or email, you may cancel in writing within 5 business days of agreeing, at no cost.',
      'We may end the service with one calendar month\'s written notice. If we do, we transfer your domain to you free of charge.',
      'We may suspend your website immediately if it is used for anything unlawful, or if it is hacked and puts visitors or other websites at risk. We will tell you why and work with you to fix it.',
      'When the service ends, your website goes offline at the end of the notice month. Your domain is transferred to you under section 5.3, or it lapses.',
    ],
  },
  {
    title: 'Uptime, backups and support',
    clauses: [
      'We aim to keep your website online at all times but cannot guarantee 100% uptime. Hosting providers, internet networks and domain registries are outside our control.',
      'We keep a copy of your website code. Please also keep your own copies of your text and photos.',
      'Support is by email or WhatsApp, Monday to Friday, 08:00 to 17:00. We respond within 2 business days. Problems caused by us are fixed at no charge.',
    ],
  },
  {
    title: 'Liability',
    clauses: [
      'We build and host your website with reasonable care and skill.',
      'We are not liable for loss caused by outages at hosting providers, internet networks or domain registries; by content you supplied; by hacking or attacks despite reasonable security; or by suspension or deletion under section 4.',
      'Our total liability for any claim is limited to the fees you paid us in the 12 months before the claim.',
      'Nothing in these terms limits our liability where the law does not allow it, including for gross negligence.',
      'You are responsible for claims made against us because of content you supplied, such as copyright or defamation claims.',
    ],
  },
  {
    title: 'Changes to prices and terms',
    clauses: [
      "Prices may change, for example when our suppliers' costs for domains or hosting go up. We normally review prices once a year.",
      "We give you at least one calendar month's written notice of any price change or change to these terms. If you don't agree, you may cancel before the change takes effect, without penalty.",
    ],
  },
  {
    title: 'Notices and general',
    clauses: [
      <>
        We send notices to the email address or WhatsApp number you gave us. Send yours to <Email />. Legal
        documents may be served at our registered office as recorded with CIPC.
      </>,
      'South African law applies. If we disagree, we first try to settle it by talking. You may also approach the National Consumer Commission or the Information Regulator.',
      'If a court finds that part of these terms is invalid, the rest still applies.',
      'These terms, together with your invoice and any written quote for extra work, are the whole agreement between us.',
    ],
  },
]

function isListClause(c: Clause): c is { text: ReactNode; list: ReactNode[] } {
  return typeof c === 'object' && c !== null && 'list' in c
}

export default function FreeWebsiteTerms() {
  return (
    <>
      <section className="page-header">
        <div className="page-header-content">
          <h1>Free Website Offer: Terms &amp; Conditions</h1>
          <p>Black Friday Free Website offer · {TERMS_VERSION}</p>
        </div>
      </section>

      <section className={styles.termsSection}>
        <div className={`container ${styles.container}`}>
          <p className={styles.back}>
            <Link href={ROUTES.en}>← Back to the free website offer</Link>
            <span aria-hidden="true"> · </span>
            <Link href={ROUTES.af} hrefLang="af" lang="af">
              Terug na die Afrikaanse bladsy
            </Link>
          </p>

          <div className={styles.block}>
            <h2>The offer in short</h2>
            <p>
              We build your website for free, and you pay {P.monthly} per month for hosting. You can cancel with one
              month&apos;s notice. Sign-ups close on {OFFER_END.en}.
            </p>
            <table className={styles.summary}>
              <tbody>
                {SUMMARY.map(([what, terms]) => (
                  <tr key={what}>
                    <th scope="row">{what}</th>
                    <td>{terms}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.block}>
            <h2>Terms &amp; Conditions</h2>
            <p>
              DDM Technology (Pty) Ltd, registration number 2025/676074/07, Weltevreden Park, Roodepoort, Gauteng.
              Email <Email />, phone and WhatsApp {CONTACT.phone}.
            </p>
            <p>
              &ldquo;We&rdquo;, &ldquo;us&rdquo; and &ldquo;DDM&rdquo; mean DDM Technology (Pty) Ltd. &ldquo;You&rdquo;
              means the church, business, organisation or person who signs up. These terms apply to the Black Friday
              Free Website offer. You accept them when you approve your preview and ask us to put your website live.{' '}
              {TERMS_VERSION}.
            </p>

            {SECTIONS.map((section, i) => (
              <div key={section.title} id={`section-${i + 1}`} className={styles.clauseSection}>
                <h3>
                  {i + 1}. {section.title}
                </h3>
                <ol className={styles.clauses}>
                  {section.clauses.map((clause, j) => (
                    <li key={j}>
                      <span className={styles.clauseNo}>
                        {i + 1}.{j + 1}
                      </span>
                      <div>
                        {isListClause(clause) ? (
                          <>
                            {clause.text}
                            <ul>
                              {clause.list.map((item, k) => (
                                <li key={k}>{item}</li>
                              ))}
                            </ul>
                          </>
                        ) : (
                          clause
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          <p className={styles.back}>
            <Link href={`${ROUTES.en}#request`}>Request your free preview →</Link>
          </p>
        </div>
      </section>
    </>
  )
}
