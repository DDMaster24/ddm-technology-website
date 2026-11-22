import type { Metadata } from 'next'
import { COPY, ROUTES } from '@/lib/free-website/content'
import FreeWebsitePage from '../free-website/_components/FreeWebsitePage'

// Afrikaans version of /free-website, linked from the church emails.
const { title, description } = COPY.af.meta

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: ROUTES.af,
    languages: { 'en-ZA': ROUTES.en, 'af-ZA': ROUTES.af },
  },
  openGraph: {
    title: `${title} | DDM Technology`,
    description,
    url: `https://ddmtech.co.za${ROUTES.af}`,
    locale: 'af_ZA',
    type: 'website',
    siteName: 'DDM Technology',
  },
}

export default function Page() {
  return <FreeWebsitePage lang="af" />
}
