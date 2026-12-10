// Config + product data for the DDM Planners pages (/planners,
// /school-calendar-2027, /skoolkalender-2027).
// Update the two Teacha! URLs below once the real listing is live.

export const SITE_URL = 'https://ddmtech.co.za'

/** Our store page on Teacha! (teacharesources.com). */
export const TEACHA_STORE_URL = 'https://www.teacharesources.com/seller/ddm-planners/'
/** The 2027 Teacher Planner listing on Teacha!. */
export const TEACHA_PLANNER_URL = 'https://www.teacharesources.com/product/2027-teacher-planner-south-africa-caps-term-dates-english-afrikaans/'

export const FREE_CALENDAR_PDF = '/downloads/2027-school-calendar-south-africa.pdf'

export const ROUTES = {
  en: '/school-calendar-2027',
  af: '/skoolkalender-2027',
  shop: '/planners',
} as const

export const PLANNER_PRODUCT = {
  name: '2027 South African Teacher Planner (English & Afrikaans)',
  nameAf: '2027 Onderwyserbeplanner (Engels en Afrikaans)',
  priceZAR: 79,
  url: TEACHA_PLANNER_URL,
  image: '/planners/cover.webp',
} as const

export const PLANNER_PREVIEWS = [
  { src: '/planners/cover.webp', en: 'Bilingual 2027 Teacher Planner covers', af: 'Tweetalige 2027 Onderwyserbeplanner-omslae' },
  { src: '/planners/whats_inside.webp', en: 'What is inside the 2027 Teacher Planner', af: 'Wat in die 2027 Onderwyserbeplanner is' },
  { src: '/planners/year_view.webp', en: 'Year view with 2027 term dates and public holidays', af: 'Jaaroorsig met 2027-kwartaaldatums en openbare vakansiedae' },
  { src: '/planners/weekly_spread.webp', en: 'Weekly planner spread', af: 'Weekbeplanner-oopslag' },
  { src: '/planners/class_list.webp', en: 'Class list and register', af: 'Klaslys en register' },
  { src: '/planners/marks_record.webp', en: 'Marks record for four terms', af: 'Puntestaat vir vier kwartale' },
] as const

export const FREE_CALENDAR_IMAGE = '/planners/free-calendar-cover.webp'
