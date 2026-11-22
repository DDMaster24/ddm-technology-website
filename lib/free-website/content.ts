// Black Friday "Free Website" offer: prices, links and all page wording.
//
// The English page (/free-website) and the Afrikaans page (/gratis-webwerf)
// both render from the `en` and `af` blocks below. Change wording here, not in
// the components. Prices live in PRICES so the pages, FAQ and terms always agree.
// Wording source: "Black Friday Free Website - Landing page.docx" (22 Nov 2026).

export type Lang = 'en' | 'af'

export const PRICES = {
  maxPages: 5,
  monthly: 'R200',
  hourly: 'R750',
  domainTransfer: 'R350',
  buyout: 'R2,500',
  mailbox: 'R50',
} as const

export const OFFER_END = { en: '31 December 2026', af: '31 Desember 2026' } as const

export const CONTACT = {
  email: 'darius@ddmtech.co.za',
  phone: '067 128 8247',
} as const

export const ROUTES = {
  en: '/free-website',
  af: '/gratis-webwerf',
  terms: '/free-website/terms',
  privacy: '/policies#privacy-policy',
  api: '/api/free-website',
} as const

export const TERMS_VERSION = 'Version 1.0, 22 November 2026'

/**
 * The exact consent wording shown next to each checkbox. The server takes the
 * wording from here (never from the browser) when it writes the proof of
 * consent into the notification email. Bump `version` whenever the wording
 * changes.
 */
export const CONSENT = {
  version: 'free-website-consent v1 (22 November 2026)',
  popia: {
    en: 'I agree that DDM Technology may use this information to prepare my free preview and contact me about it, as described in the privacy policy.',
    af: 'Ek stem in dat DDM Technology hierdie inligting gebruik om my gratis voorskou voor te berei en my daaroor te kontak, soos in die privaatheidsbeleid beskryf.',
  },
  marketing: {
    en: 'Send me occasional news and offers from DDM Technology. (Optional)',
    af: 'Stuur my af en toe nuus en aanbiedinge van DDM Technology. (Opsioneel)',
  },
} as const

/** The words inside the consent sentence that link to the privacy policy. */
const PRIVACY_LINK_WORDS = { en: 'privacy policy', af: 'privaatheidsbeleid' } as const

function splitConsent(lang: Lang) {
  const text = CONSENT.popia[lang]
  const words = PRIVACY_LINK_WORDS[lang]
  const at = text.lastIndexOf(words)
  return { before: text.slice(0, at), link: words, after: text.slice(at + words.length) }
}

export const EXAMPLES = [
  { name: 'NG Gemeente Weltevreden', url: 'https://ng-weltevreden.vercel.app' },
  { name: 'GKRTB Wes', url: 'https://gkrtb-webwerf.vercel.app' },
] as const

const P = PRICES

const en = {
  meta: {
    title: 'Free Website: Black Friday Offer',
    description: `We build your website for free. You only pay ${P.monthly} a month for hosting. For churches, small businesses and organisations: up to ${P.maxPages} pages, mobile-friendly, no long contract. Offer ends ${OFFER_END.en}.`,
  },
  langSwitchLabel: 'Language',
  ids: { form: 'request', examples: 'examples' },

  badge: `Black Friday offer · until ${OFFER_END.en}`,
  heroTitle: 'We build your website for free.',
  heroAccent: `You only pay ${P.monthly} a month for hosting.`,
  heroLead: `For churches, small businesses and organisations. Up to ${P.maxPages} pages, looks great on a phone, and we handle all the technical work. No long contract.`,
  heroCta: 'Request my free preview',
  heroCta2: 'See examples',
  heroNote: 'No obligation. You see your website before you decide anything.',

  stepsTitle: 'How it works',
  steps: [
    { title: 'Request.', body: 'Fill in the form below. It takes about two minutes.' },
    {
      title: 'Get your free preview.',
      body: 'We build a preview of your website and send you the link. You are under no obligation.',
    },
    {
      title: 'Go live.',
      body: `Like it? We make one round of changes, connect your domain and put it online. Only then does the ${P.monthly} a month start.`,
    },
  ],

  includedTitle: "What's included",
  included: [
    `Up to ${P.maxPages} pages`,
    'Works well on phones, tablets and computers',
    'One round of changes before launch',
    'Your own domain, e.g. yourbusiness.co.za',
    'Hosting and SSL certificate (the padlock in the browser)',
    'Contact page with your details and a map',
    'We keep the website online and secure',
  ],
  excludedTitle: 'Not included',
  excluded: [
    `Email mailboxes (${P.mailbox} per mailbox per month)`,
    `Extra pages or changes after launch (${P.hourly} per hour, always quoted first)`,
    'Writing text, photography or logo design',
    'Online shops, payments, bookings or member logins',
  ],

  priceTitle: 'One simple price',
  priceAmount: P.monthly,
  pricePer: 'per month',
  priceSub: 'Domain, hosting, SSL and maintenance included.',
  pricePoints: [
    'Building the website is free',
    "Month to month: cancel with one month's notice",
    `DDM Technology is not VAT-registered, so ${P.monthly} is the full amount`,
  ],

  examplesTitle: "Websites we've built",
  examplesVisit: 'Visit website',
  opensInNewTab: '(opens in a new tab)',

  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: "What's the catch?",
      a: `There isn't one. We build the website for free because we earn from the monthly hosting. You pay ${P.monthly} a month and nothing more, unless you ask for extra work. Then we always quote first.`,
    },
    {
      q: 'Who owns the domain?',
      a: `While your service is active, DDM Technology registers and holds the domain for you and takes care of renewals. Once your account is fully paid up, you can ask us at any time to transfer it into your name. The admin fee is ${P.domainTransfer}. If you already own a domain, it stays in your name.`,
    },
    {
      q: 'What if we stop paying?',
      a: "We send a reminder first. If a month stays unpaid, we give 7 days' written notice and then the website is switched off. Once you pay, it's back within 2 business days. After 3 months unpaid we send a final notice, and 14 days later the website and domain are deleted.",
    },
    {
      q: 'Is there a contract?',
      a: "Only a month-to-month agreement. You can cancel at any time with one calendar month's written notice.",
    },
    {
      q: 'Who owns the website?',
      a: `Your content (text, logo and photos) is yours. The design and code stay DDM's, which is how we can build it for free. If you later want to move to another provider, you can buy the design and code for ${P.buyout}.`,
    },
    {
      q: 'Can we add pages or make changes later?',
      a: `Yes. After launch we do changes and extra pages at ${P.hourly} per hour, and we always give you a price first.`,
    },
    {
      q: 'How long does it take?',
      a: 'We send the preview as soon as we have your details, usually within a week or two. The sooner we get your text and photos, the sooner you are online.',
    },
    {
      q: 'What do you do with our information?',
      a: "We only use it to build your preview and contact you about it. We don't sell or share it. You can ask us to delete it at any time.",
    },
  ],

  form: {
    title: 'Request your free preview',
    lead: "Fill in the form and we'll contact you within 2 business days.",
    requiredNote: '* Required',
    name: 'Full name',
    organisation: 'Church or business name',
    type: 'Type',
    typeOptions: [
      { value: 'church', label: 'Church / congregation' },
      { value: 'business', label: 'Business' },
      { value: 'other', label: 'Other' },
    ],
    email: 'Email address',
    phone: 'Phone / WhatsApp',
    phonePlaceholder: '082 123 4567',
    currentWebsite: 'Current website (if any)',
    currentWebsitePlaceholder: 'yourbusiness.co.za',
    include: 'What should the website include?',
    includePlaceholder: 'E.g. services, opening hours, contact details, a photo gallery …',
    siteLanguage: 'Website language',
    languageOptions: [
      { value: 'af', label: 'Afrikaans' },
      { value: 'en', label: 'English' },
      { value: 'both', label: 'Both' },
    ],
    consent: splitConsent('en'),
    marketing: CONSENT.marketing.en as string,
    termsLink: 'Read the full terms and conditions',
    honeypotLabel: 'Leave this field empty',
    submit: 'Send my request',
    sending: 'Sending …',
    successTitle: 'Thank you!',
    success: "We've received your request and will contact you within 2 business days.",
    errors: {
      name: 'Please enter your full name.',
      organisation: 'Please enter your church or business name.',
      type: 'Please choose a type.',
      email: 'Please enter a valid email address.',
      phone: 'Please enter a valid phone number, e.g. 082 123 4567.',
      currentWebsite: 'Please enter a web address like yourbusiness.co.za, or leave this empty.',
      siteLanguage: 'Please choose the website language.',
      consent: 'Please tick this box so that we may use your details to prepare your preview.',
      tooLong: 'This is too long. Please keep it under {max} characters.',
      summary: 'Some fields need your attention. Please check the messages below.',
      tooFast: 'That was very quick! Please check your details and press "Send my request" again.',
      rateLimited: `You've sent several requests in a short time. Please wait 10 minutes and try again, or WhatsApp us on ${CONTACT.phone}.`,
      server: `Something went wrong and your request was not sent. Please try again, or email us at ${CONTACT.email}.`,
    },
  },

  finePrint: `Offer valid for requests we receive by ${OFFER_END.en}.`,
  termsLink: 'Read the full terms and conditions',
  privacyLink: 'Privacy policy',
}

export type PageCopy = typeof en
export type FormCopy = PageCopy['form']

const af: PageCopy = {
  meta: {
    title: 'Gratis webwerf: Black Friday-aanbod',
    description: `Ons bou u webwerf gratis. U betaal net ${P.monthly} per maand vir hosting. Vir gemeentes, klein besighede en organisasies: tot ${P.maxPages} bladsye, selfoonvriendelik, geen lang kontrak nie. Aanbod eindig ${OFFER_END.af}.`,
  },
  langSwitchLabel: 'Taal',
  ids: { form: 'aanvraag', examples: 'voorbeelde' },

  badge: `Black Friday-aanbod · tot ${OFFER_END.af}`,
  heroTitle: 'Ons bou u webwerf gratis.',
  heroAccent: `U betaal net ${P.monthly} per maand vir hosting.`,
  heroLead: `Vir gemeentes, klein besighede en organisasies. Tot ${P.maxPages} bladsye, mooi op 'n selfoon, en ons doen al die tegniese werk. Geen lang kontrak nie.`,
  heroCta: 'Vra my gratis voorskou aan',
  heroCta2: 'Sien voorbeelde',
  heroNote: 'Geen verpligting nie. U sien u webwerf eers voordat u enigiets besluit.',

  stepsTitle: 'Hoe dit werk',
  steps: [
    { title: 'Vra aan.', body: 'Vul die vorm hieronder in. Dit vat sowat twee minute.' },
    {
      title: 'Kry u gratis voorskou.',
      body: "Ons bou 'n voorskou van u webwerf en stuur vir u die skakel. U is tot niks verplig nie.",
    },
    {
      title: 'Gaan aanlyn.',
      body: `Hou u daarvan? Ons maak een rondte veranderinge, koppel u domein en sit dit aanlyn. Eers dan begin die ${P.monthly} per maand.`,
    },
  ],

  includedTitle: 'Wat is ingesluit',
  included: [
    `Tot ${P.maxPages} bladsye`,
    'Werk mooi op selfone, tablette en rekenaars',
    'Een rondte veranderinge voor bekendstelling',
    'U eie domein, bv. ugemeente.co.za',
    'Hosting en SSL-sertifikaat (die slotjie in die blaaier)',
    'Kontakbladsy met u besonderhede en kaart',
    'Ons hou die webwerf aanlyn en veilig',
  ],
  excludedTitle: 'Nie ingesluit nie',
  excluded: [
    `E-posbusse (${P.mailbox} per posbus per maand)`,
    `Ekstra bladsye of veranderinge ná bekendstelling (${P.hourly} per uur, altyd eers gekwoteer)`,
    'Teks skryf, fotografie of logo-ontwerp',
    'Aanlynwinkels, betalings, besprekings of lede-aantekening',
  ],

  priceTitle: 'Een eenvoudige prys',
  priceAmount: P.monthly,
  pricePer: 'per maand',
  priceSub: 'Domein, hosting, SSL en onderhoud ingesluit.',
  pricePoints: [
    'Die webwerf-bou self is gratis',
    'Maand-tot-maand: kanselleer met een maand kennis',
    `DDM Technology is nie BTW-geregistreer nie, so ${P.monthly} is die volle bedrag`,
  ],

  examplesTitle: 'Webwerwe wat ons gebou het',
  examplesVisit: 'Besoek webwerf',
  opensInNewTab: '(maak in nuwe oortjie oop)',

  faqTitle: 'Algemene vrae',
  faq: [
    {
      q: 'Wat is die vangplek?',
      a: `Daar is nie een nie. Ons bou die webwerf gratis omdat ons op die maandelikse hosting verdien. U betaal ${P.monthly} per maand en niks meer nie, tensy u self ekstra werk vra. Dan kwoteer ons altyd eers.`,
    },
    {
      q: 'Wie besit die domein?',
      a: `Terwyl u diens aktief is, registreer en hou DDM Technology die domein namens u, en ons sorg vir die hernuwings. Sodra u rekening ten volle betaal is, kan u enige tyd vra dat ons dit na u naam oordra. Die administrasiefooi is ${P.domainTransfer}. As u reeds 'n domein besit, bly dit in u naam.`,
    },
    {
      q: 'Wat gebeur as ons ophou betaal?',
      a: "Ons stuur eers 'n herinnering. As 'n maand onbetaal bly, gee ons 7 dae skriftelike kennis en dan word die webwerf tydelik afgeskakel. Sodra u betaal, is dit binne 2 werksdae terug. Ná 3 maande onbetaal stuur ons 'n finale kennisgewing, en 14 dae later word die webwerf en domein verwyder.",
    },
    {
      q: "Is daar 'n kontrak?",
      a: "Net 'n maand-tot-maand-ooreenkoms. U kan enige tyd kanselleer met een kalendermaand se skriftelike kennis.",
    },
    {
      q: 'Wie besit die webwerf?',
      a: `U inhoud (teks, logo en foto's) is u s'n. Die ontwerp en kode bly DDM s'n, en dis hoe ons dit gratis kan bou. Wil u later na 'n ander verskaffer skuif, kan u die ontwerp en kode vir ${P.buyout} koop.`,
    },
    {
      q: 'Kan ons later bladsye byvoeg of iets verander?',
      a: `Ja. Ná bekendstelling doen ons veranderinge en ekstra bladsye teen ${P.hourly} per uur, en ons gee altyd eers 'n prys.`,
    },
    {
      q: 'Hoe lank vat dit?',
      a: "Ons stuur die voorskou sodra ons u inligting het, gewoonlik binne 'n week of twee. Hoe gouer ons u teks en foto's kry, hoe gouer is u aanlyn.",
    },
    {
      q: 'Wat doen julle met ons inligting?',
      a: 'Ons gebruik dit net om u voorskou te maak en u daaroor te kontak. Ons verkoop of deel dit nie. U kan enige tyd vra dat ons dit verwyder.',
    },
  ],

  form: {
    title: 'Vra u gratis voorskou aan',
    lead: 'Vul die vorm in en ons kontak u binne 2 werksdae.',
    requiredNote: '* Verpligtend',
    name: 'Naam en van',
    organisation: 'Naam van gemeente of besigheid',
    type: 'Tipe',
    typeOptions: [
      { value: 'church', label: 'Kerk / gemeente' },
      { value: 'business', label: 'Besigheid' },
      { value: 'other', label: 'Ander' },
    ],
    email: 'E-posadres',
    phone: 'Telefoon / WhatsApp',
    phonePlaceholder: '082 123 4567',
    currentWebsite: 'Huidige webwerf (as daar een is)',
    currentWebsitePlaceholder: 'ugemeente.co.za',
    include: 'Wat moet die webwerf insluit?',
    includePlaceholder: "Bv. eredienstye, gebeure, kontakbesonderhede, 'n fotogalery …",
    siteLanguage: 'Taal van die webwerf',
    languageOptions: [
      { value: 'af', label: 'Afrikaans' },
      { value: 'en', label: 'Engels' },
      { value: 'both', label: 'Albei' },
    ],
    consent: splitConsent('af'),
    marketing: CONSENT.marketing.af,
    termsLink: 'Lees die volle terme en voorwaardes (in Engels)',
    honeypotLabel: 'Los hierdie veld leeg',
    submit: 'Stuur my aanvraag',
    sending: 'Besig om te stuur …',
    successTitle: 'Dankie!',
    success: 'Ons het u aanvraag ontvang en kontak u binne 2 werksdae.',
    errors: {
      name: 'Vul asseblief u naam en van in.',
      organisation: 'Vul asseblief die naam van u gemeente of besigheid in.',
      type: "Kies asseblief 'n tipe.",
      email: "Vul asseblief 'n geldige e-posadres in.",
      phone: "Vul asseblief 'n geldige telefoonnommer in, bv. 082 123 4567.",
      currentWebsite: "Vul asseblief 'n webadres soos ugemeente.co.za in, of los dit leeg.",
      siteLanguage: 'Kies asseblief die taal van die webwerf.',
      consent: 'Merk asseblief hierdie blokkie sodat ons u besonderhede kan gebruik om u voorskou voor te berei.',
      tooLong: 'Dit is te lank. Hou dit asseblief korter as {max} karakters.',
      summary: 'Sommige velde kort u aandag. Kyk asseblief na die boodskappe hieronder.',
      tooFast: 'Dit was baie vinnig! Kyk asseblief u besonderhede na en druk weer "Stuur my aanvraag".',
      rateLimited: `U het verskeie aanvrae kort na mekaar gestuur. Wag asseblief 10 minute en probeer weer, of WhatsApp ons by ${CONTACT.phone}.`,
      server: `Iets het skeefgeloop en u aanvraag is nie gestuur nie. Probeer asseblief weer, of e-pos ons by ${CONTACT.email}.`,
    },
  },

  finePrint: `Aanbod geld vir aanvrae wat ons teen ${OFFER_END.af} ontvang.`,
  termsLink: 'Lees die volle terme en voorwaardes (in Engels)',
  privacyLink: 'Privaatheidsbeleid',
}

export const COPY: Record<Lang, PageCopy> = { en, af }
