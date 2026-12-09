import type { Metadata } from 'next'
import { CALENDAR_COPY, type PlannerLang } from '@/lib/planners-content'
import { ROUTES, SITE_URL } from '@/lib/planners'

export function calendarMetadata(lang: PlannerLang): Metadata {
  const t = CALENDAR_COPY[lang]
  const url = `${SITE_URL}${t.path}`
  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    alternates: {
      canonical: t.path,
      languages: {
        'en-ZA': ROUTES.en,
        'af-ZA': ROUTES.af,
        'x-default': ROUTES.en,
      },
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url,
      locale: t.ogLocale,
      type: 'website',
      siteName: 'DDM Technology',
      images: [{ url: `${SITE_URL}/planners/cover.webp`, width: 900, height: 900, alt: t.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.metaTitle,
      description: t.metaDescription,
      images: [`${SITE_URL}/planners/cover.webp`],
    },
  }
}
