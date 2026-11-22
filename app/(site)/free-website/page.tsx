import type { Metadata } from 'next'
import { COPY, ROUTES } from '@/lib/free-website/content'
import FreeWebsitePage from './_components/FreeWebsitePage'

const { title, description } = COPY.en.meta

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: ROUTES.en,
    languages: { 'en-ZA': ROUTES.en, 'af-ZA': ROUTES.af },
  },
  openGraph: {
    title: `${title} | DDM Technology`,
    description,
    url: `https://ddmtech.co.za${ROUTES.en}`,
    locale: 'en_ZA',
    type: 'website',
    siteName: 'DDM Technology',
  },
}

export default function Page() {
  return <FreeWebsitePage lang="en" />
}
