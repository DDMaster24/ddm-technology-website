import { FREE_CALENDAR_PDF, ROUTES, SITE_URL } from './planners'

export type PlannerLang = 'en' | 'af'

type Row = readonly string[]

export interface FaqItem {
  q: string
  a: string
}

export interface CalendarCopy {
  lang: PlannerLang
  htmlLang: string
  path: string
  metaTitle: string
  metaDescription: string
  ogLocale: string
  switchLabel: string
  switchTo: string
  h1: string
  lead: string
  badge: string
  quickFacts: { label: string; value: string }[]
  downloadTitle: string
  downloadText: string
  downloadCta: string
  downloadNote: string
  termsTitle: string
  termsIntro: string
  termsHead: Row
  terms: Row[]
  termsTotal: Row
  termsNote: string
  adminTitle: string
  adminText: string
  holidaysTitle: string
  holidaysIntro: string
  holidaysHead: Row
  holidays: Row[]
  holidaysNote: string
  longTitle: string
  longIntro: string
  longHead: Row
  longWeekends: Row[]
  longNote: string
  faqTitle: string
  faq: FaqItem[]
  promoTitle: string
  promoText: string
  promoBullets: string[]
  promoPrice: string
  promoCta: string
  promoNote: string
  previewAlt: 'en' | 'af'
  sourceNote: string
  moreTitle: string
  moreLink: string
  breadcrumbHome: string
}

export const SOURCE_EN =
  'Source: Department of Basic Education 2027 school calendar for public schools (Government Gazette 52178) and the Public Holidays Act.'
export const SOURCE_AF =
  'Bron: Departement van Basiese Onderwys se 2027-skoolkalender vir openbare skole (Staatskoerant 52178) en die Wet op Openbare Vakansiedae.'

const EN: CalendarCopy = {
  lang: 'en',
  htmlLang: 'en-ZA',
  path: ROUTES.en,
  metaTitle: '2027 School Calendar South Africa: Term Dates',
  metaDescription:
    'Official 2027 school calendar for South Africa: term dates, school days, public holidays and long weekends. Free printable PDF download.',
  ogLocale: 'en_ZA',
  switchLabel: 'Language',
  switchTo: 'Afrikaans: Skoolkalender 2027',
  h1: '2027 School Calendar South Africa – Term Dates & Public Holidays',
  lead:
    'Everything you need for the 2027 school year in one place: the official term dates for public schools in all provinces, the number of school days per term, teacher admin days, public holidays and the long weekends worth planning around. Download the free printable calendar at the bottom of this section.',
  badge: 'Official DBE 2027 dates',
  quickFacts: [
    { label: 'Schools open', value: '13 January 2027' },
    { label: 'Schools close', value: '8 December 2027' },
    { label: 'School days', value: '197' },
    { label: 'Terms', value: '4' },
  ],
  downloadTitle: 'Free 2027 school calendar (PDF)',
  downloadText:
    'A clean, printable A4 calendar with all four terms, public holidays and the special school holiday. Stick it on the fridge or the staffroom wall.',
  downloadCta: 'Download the free PDF',
  downloadNote: 'Free. No sign-up needed.',
  termsTitle: '2027 school terms in South Africa',
  termsIntro:
    'These are the term dates for public schools in every province. Private schools usually follow similar dates but can differ, so check with your school.',
  termsHead: ['Term', 'Opens', 'Closes', 'School days'],
  terms: [
    ['Term 1', 'Wed, 13 January', 'Fri, 19 March', '48'],
    ['Term 2', 'Tue, 6 April', 'Fri, 25 June', '56'],
    ['Term 3', 'Tue, 20 July', 'Wed, 22 September', '46'],
    ['Term 4', 'Tue, 5 October', 'Wed, 8 December', '47'],
  ],
  termsTotal: ['Total', '', '', '197'],
  termsNote:
    'School days exclude weekends, public holidays that fall on a school day and the special school holiday on Monday, 26 April.',
  adminTitle: 'Teacher admin days and special school holiday',
  adminText:
    'Teachers report back on Monday 11 and Tuesday 12 January 2027, before learners return on Wednesday 13 January. The year closes for teachers with admin days on Thursday 9 and Friday 10 December 2027. Monday 26 April 2027 is a special school holiday, which links Freedom Day (Tuesday 27 April) to the weekend.',
  holidaysTitle: 'Public holidays 2027 South Africa',
  holidaysIntro:
    'When a public holiday falls on a Sunday, the following Monday is also a public holiday. That happens twice in 2027.',
  holidaysHead: ['Holiday', 'Date', 'Note'],
  holidays: [
    ["New Year's Day", 'Fri, 1 January', ''],
    ['Human Rights Day', 'Sun, 21 March', 'Monday 22 March is a public holiday'],
    ['Good Friday', 'Fri, 26 March', ''],
    ['Family Day', 'Mon, 29 March', ''],
    ['Freedom Day', 'Tue, 27 April', 'Monday 26 April is a special school holiday'],
    ["Workers' Day", 'Sat, 1 May', 'Falls on a Saturday'],
    ['Youth Day', 'Wed, 16 June', ''],
    ["National Women's Day", 'Mon, 9 August', ''],
    ['Heritage Day', 'Fri, 24 September', ''],
    ['Day of Reconciliation', 'Thu, 16 December', ''],
    ['Christmas Day', 'Sat, 25 December', 'Falls on a Saturday'],
    ['Day of Goodwill', 'Sun, 26 December', 'Monday 27 December is a public holiday'],
  ],
  holidaysNote: 'There are 12 public holidays in 2027. Two of them (Human Rights Day and Day of Goodwill) move to the Monday.',
  longTitle: 'Long weekends in 2027',
  longIntro: 'These are the long weekends created by public holidays and the special school holiday in 2027.',
  longHead: ['Long weekend', 'Dates', 'Days off'],
  longWeekends: [
    ["New Year's Day", 'Fri 1 – Sun 3 January', '3'],
    ['Human Rights Day', 'Sat 20 – Mon 22 March', '3'],
    ['Easter (Good Friday and Family Day)', 'Fri 26 – Mon 29 March', '4'],
    ['Freedom Day (with the special school holiday)', 'Sat 24 – Tue 27 April', '4 (schools)'],
    ["Women's Day", 'Sat 7 – Mon 9 August', '3'],
    ['Heritage Day', 'Fri 24 – Sun 26 September', '3'],
    ['Christmas and Goodwill', 'Sat 25 – Mon 27 December', '3'],
  ],
  longNote:
    'Youth Day (Wednesday 16 June) and Reconciliation Day (Thursday 16 December) fall mid-week, so there is no automatic long weekend. Workers\' Day falls on a Saturday with no day off in lieu.',
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'When does school start in 2027?',
      a: 'Public schools open for learners on Wednesday, 13 January 2027. Teachers return two days earlier, on Monday 11 January.',
    },
    {
      q: 'When does school close in 2027?',
      a: 'Term 4 ends on Wednesday, 8 December 2027 for learners. Teachers have admin days on 9 and 10 December.',
    },
    {
      q: 'How many school days are there in 2027?',
      a: 'There are 197 school days in 2027: 48 in Term 1, 56 in Term 2, 46 in Term 3 and 47 in Term 4.',
    },
    {
      q: 'What are the 2027 school term dates?',
      a: 'Term 1: 13 January to 19 March. Term 2: 6 April to 25 June. Term 3: 20 July to 22 September. Term 4: 5 October to 8 December.',
    },
    {
      q: 'What are the long weekends in 2027?',
      a: 'The long weekends are New Year (1–3 January), Human Rights Day (20–22 March), Easter (26–29 March), Freedom Day (24–27 April, with the special school holiday on 26 April), Women\'s Day (7–9 August), Heritage Day (24–26 September) and Christmas (25–27 December).',
    },
    {
      q: 'Is 26 April 2027 a school holiday?',
      a: 'Yes. Monday, 26 April 2027 is a special school holiday on the DBE calendar. It is not a public holiday, so many workplaces stay open.',
    },
    {
      q: 'Do all provinces have the same school terms?',
      a: 'Yes. The 2027 calendar applies to public schools in all provinces, with the same opening and closing dates.',
    },
    {
      q: 'Is the calendar free to print?',
      a: 'Yes. Download the PDF, print it as often as you like and share it with colleagues and parents.',
    },
  ],
  promoTitle: 'Plan the whole year: the 2027 Teacher Planner',
  promoText:
    'The calendar tells you the dates. The DDM 2027 Teacher Planner helps you use them. It is a printable, bilingual planner (English and Afrikaans) built around the 2027 CAPS terms, with the term dates and public holidays already filled in.',
  promoBullets: [
    '78 pages in each language: English and Afrikaans PDFs',
    'Year view, 4 term overviews and 12 monthly calendars',
    '42 weekly planners with the 2027 dates filled in',
    'Class list, register, marks for 4 terms and birthdays',
    'Parent contact log, meeting notes, duty roster and term reflections',
    'Editable Excel file included. A4, print at home or at school',
  ],
  promoPrice: 'R79',
  promoCta: 'Get the 2027 Teacher Planner on Teacha!',
  promoNote: 'Sold on Teacha!. Instant digital download.',
  previewAlt: 'en',
  sourceNote: SOURCE_EN,
  moreTitle: 'More from DDM Planners',
  moreLink: 'Browse all DDM Planners',
  breadcrumbHome: 'Home',
};

const AF: CalendarCopy = {
  lang: 'af',
  htmlLang: 'af-ZA',
  path: ROUTES.af,
  metaTitle: 'Skoolkalender 2027 Suid-Afrika: Skoolkwartale',
  metaDescription:
    'Amptelike skoolkalender 2027 vir Suid-Afrika: skoolkwartale, skooldae, openbare vakansiedae en langnaweke. Gratis PDF om te druk.',
  ogLocale: 'af_ZA',
  switchLabel: 'Taal',
  switchTo: 'English: 2027 School Calendar',
  h1: 'Skoolkalender 2027 – Skoolkwartale en Openbare Vakansiedae',
  lead:
    'Alles wat jy vir die 2027-skooljaar nodig het op een plek: die amptelike kwartaaldatums vir openbare skole in alle provinsies, die aantal skooldae per kwartaal, onderwysers se administrasiedae, openbare vakansiedae en die langnaweke om op te beplan. Laai die gratis kalender om te druk hieronder af.',
  badge: 'Amptelike DBO-datums vir 2027',
  quickFacts: [
    { label: 'Skole open', value: '13 Januarie 2027' },
    { label: 'Skole sluit', value: '8 Desember 2027' },
    { label: 'Skooldae', value: '197' },
    { label: 'Kwartale', value: '4' },
  ],
  downloadTitle: 'Gratis skoolkalender 2027 (PDF)',
  downloadText:
    '\'n Netjiese A4-kalender om te druk, met al vier kwartale, openbare vakansiedae en die spesiale skoolvakansiedag. Plak dit op die yskas of in die onderwyserskamer.',
  downloadCta: 'Laai die gratis PDF af',
  downloadNote: 'Gratis. Geen registrasie nodig nie.',
  termsTitle: 'Skoolkwartale 2027 in Suid-Afrika',
  termsIntro:
    'Dit is die kwartaaldatums vir openbare skole in elke provinsie. Privaatskole volg gewoonlik soortgelyke datums, maar dit kan verskil, so kontak jou skool.',
  termsHead: ['Kwartaal', 'Open', 'Sluit', 'Skooldae'],
  terms: [
    ['Kwartaal 1', 'Woe, 13 Januarie', 'Vry, 19 Maart', '48'],
    ['Kwartaal 2', 'Din, 6 April', 'Vry, 25 Junie', '56'],
    ['Kwartaal 3', 'Din, 20 Julie', 'Woe, 22 September', '46'],
    ['Kwartaal 4', 'Din, 5 Oktober', 'Woe, 8 Desember', '47'],
  ],
  termsTotal: ['Totaal', '', '', '197'],
  termsNote:
    'Skooldae sluit naweke, openbare vakansiedae wat op \'n skooldag val en die spesiale skoolvakansiedag op Maandag, 26 April uit.',
  adminTitle: 'Onderwysers se administrasiedae en spesiale skoolvakansiedag',
  adminText:
    'Onderwysers meld Maandag 11 en Dinsdag 12 Januarie 2027 weer by die skool aan, voordat leerders op Woensdag 13 Januarie terugkeer. Die jaar sluit vir onderwysers met administrasiedae op Donderdag 9 en Vrydag 10 Desember 2027. Maandag 26 April 2027 is \'n spesiale skoolvakansiedag, wat Vryheidsdag (Dinsdag 27 April) aan die naweek koppel.',
  holidaysTitle: 'Openbare vakansiedae 2027 Suid-Afrika',
  holidaysIntro:
    'Wanneer \'n openbare vakansiedag op \'n Sondag val, is die Maandag daarna ook \'n openbare vakansiedag. Dit gebeur twee keer in 2027.',
  holidaysHead: ['Vakansiedag', 'Datum', 'Nota'],
  holidays: [
    ['Nuwejaarsdag', 'Vry, 1 Januarie', ''],
    ['Menseregtedag', 'Son, 21 Maart', 'Maandag 22 Maart is \'n openbare vakansiedag'],
    ['Goeie Vrydag', 'Vry, 26 Maart', ''],
    ['Gesinsdag', 'Maa, 29 Maart', ''],
    ['Vryheidsdag', 'Din, 27 April', 'Maandag 26 April is \'n spesiale skoolvakansiedag'],
    ['Werkersdag', 'Sat, 1 Mei', 'Val op \'n Saterdag'],
    ['Jeugdag', 'Woe, 16 Junie', ''],
    ['Nasionale Vrouedag', 'Maa, 9 Augustus', ''],
    ['Erfenisdag', 'Vry, 24 September', ''],
    ['Versoeningsdag', 'Don, 16 Desember', ''],
    ['Kersdag', 'Sat, 25 Desember', 'Val op \'n Saterdag'],
    ['Welwillendheidsdag', 'Son, 26 Desember', 'Maandag 27 Desember is \'n openbare vakansiedag'],
  ],
  holidaysNote: 'Daar is 12 openbare vakansiedae in 2027. Twee daarvan (Menseregtedag en Welwillendheidsdag) skuif na die Maandag.',
  longTitle: 'Langnaweke in 2027',
  longIntro: 'Dit is die langnaweke wat deur openbare vakansiedae en die spesiale skoolvakansiedag in 2027 geskep word.',
  longHead: ['Langnaweek', 'Datums', 'Dae af'],
  longWeekends: [
    ['Nuwejaarsdag', 'Vry 1 – Son 3 Januarie', '3'],
    ['Menseregtedag', 'Sat 20 – Maa 22 Maart', '3'],
    ['Paasnaweek (Goeie Vrydag en Gesinsdag)', 'Vry 26 – Maa 29 Maart', '4'],
    ['Vryheidsdag (met die spesiale skoolvakansiedag)', 'Sat 24 – Din 27 April', '4 (skole)'],
    ['Vrouedag', 'Sat 7 – Maa 9 Augustus', '3'],
    ['Erfenisdag', 'Vry 24 – Son 26 September', '3'],
    ['Kersfees en Welwillendheidsdag', 'Sat 25 – Maa 27 Desember', '3'],
  ],
  longNote:
    'Jeugdag (Woensdag 16 Junie) en Versoeningsdag (Donderdag 16 Desember) val middel in die week, so daar is nie vanself \'n langnaweek nie. Werkersdag val op \'n Saterdag en daar is nie \'n dag af in die plek daarvan nie.',
  faqTitle: 'Gereelde vrae',
  faq: [
    {
      q: 'Wanneer begin skool in 2027?',
      a: 'Openbare skole open vir leerders op Woensdag, 13 Januarie 2027. Onderwysers keer twee dae vroeër terug, op Maandag 11 Januarie.',
    },
    {
      q: 'Wanneer sluit skool in 2027?',
      a: 'Kwartaal 4 eindig vir leerders op Woensdag, 8 Desember 2027. Onderwysers het administrasiedae op 9 en 10 Desember.',
    },
    {
      q: 'Hoeveel skooldae is daar in 2027?',
      a: 'Daar is 197 skooldae in 2027: 48 in Kwartaal 1, 56 in Kwartaal 2, 46 in Kwartaal 3 en 47 in Kwartaal 4.',
    },
    {
      q: 'Wat is die skoolkwartale vir 2027?',
      a: 'Kwartaal 1: 13 Januarie tot 19 Maart. Kwartaal 2: 6 April tot 25 Junie. Kwartaal 3: 20 Julie tot 22 September. Kwartaal 4: 5 Oktober tot 8 Desember.',
    },
    {
      q: 'Wat is die langnaweke in 2027?',
      a: 'Die langnaweke is Nuwejaar (1–3 Januarie), Menseregtedag (20–22 Maart), Pase (26–29 Maart), Vryheidsdag (24–27 April, met die spesiale skoolvakansiedag op 26 April), Vrouedag (7–9 Augustus), Erfenisdag (24–26 September) en Kersfees (25–27 Desember).',
    },
    {
      q: 'Is 26 April 2027 \'n skoolvakansiedag?',
      a: 'Ja. Maandag, 26 April 2027 is \'n spesiale skoolvakansiedag op die DBO-kalender. Dit is nie \'n openbare vakansiedag nie, so baie werkplekke bly oop.',
    },
    {
      q: 'Het alle provinsies dieselfde skoolkwartale?',
      a: 'Ja. Die 2027-kalender geld vir openbare skole in alle provinsies, met dieselfde open- en sluitdatums.',
    },
    {
      q: 'Is die kalender gratis om te druk?',
      a: 'Ja. Laai die PDF af, druk dit so dikwels as wat jy wil en deel dit met kollegas en ouers.',
    },
  ],
  promoTitle: 'Beplan die hele jaar: die 2027 Onderwyserbeplanner',
  promoText:
    'Die kalender gee jou die datums. Die DDM 2027 Onderwyserbeplanner help jou om dit te gebruik. Dit is \'n tweetalige beplanner (Afrikaans en Engels) om te druk, gebou rondom die 2027 KABV-kwartale, met die kwartaaldatums en openbare vakansiedae reeds ingevul.',
  promoBullets: [
    '78 bladsye in elke taal: Afrikaanse en Engelse PDF\'s',
    'Jaaroorsig, 4 kwartaaloorsigte en 12 maandkalenders',
    '42 weekbeplanners met die 2027-datums reeds ingevul',
    'Klaslys, register, punte vir 4 kwartale en verjaarsdae',
    'Ouerkontaklys, vergadernotas, diensrooster en kwartaalbesinnings',
    'Wysigbare Excel-lêer ingesluit. A4, druk by die huis of skool',
  ],
  promoPrice: 'R79',
  promoCta: 'Kry die 2027 Onderwyserbeplanner op Teacha!',
  promoNote: 'Verkoop op Teacha!. Onmiddellike digitale aflaai.',
  previewAlt: 'af',
  sourceNote: SOURCE_AF,
  moreTitle: 'Meer van DDM Planners',
  moreLink: 'Kyk na alle DDM Planners',
  breadcrumbHome: 'Tuis',
};

export const CALENDAR_COPY: Record<PlannerLang, CalendarCopy> = { en: EN, af: AF };

export function faqJsonLd(copy: CalendarCopy) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: copy.htmlLang,
    mainEntity: copy.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export const absolute = (path: string) => `${SITE_URL}${path}`
export { FREE_CALENDAR_PDF }
