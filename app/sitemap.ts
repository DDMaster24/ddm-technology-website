import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ddmtech.co.za'
  const lastModified = new Date('2026-04-04')

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  // Black Friday free-website offer (English and Afrikaans pages).
  const offerModified = new Date('2026-11-22')
  const offerLanguages = {
    'en-ZA': `${baseUrl}/free-website`,
    'af-ZA': `${baseUrl}/gratis-webwerf`,
  }
  const freeWebsiteRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/free-website`,
      lastModified: offerModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: { languages: offerLanguages },
    },
    {
      url: `${baseUrl}/gratis-webwerf`,
      lastModified: offerModified,
      changeFrequency: 'weekly',
      priority: 0.6,
      alternates: { languages: offerLanguages },
    },
    {
      url: `${baseUrl}/free-website/terms`,
      lastModified: offerModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  // DDM Planners: 2027 school calendar (EN + AF) and the planners shop page.
  const plannersModified = new Date('2026-12-09')
  const calendarLanguages = {
    'en-ZA': `${baseUrl}/school-calendar-2027`,
    'af-ZA': `${baseUrl}/skoolkalender-2027`,
  }
  const plannerRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/school-calendar-2027`,
      lastModified: plannersModified,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: calendarLanguages },
    },
    {
      url: `${baseUrl}/skoolkalender-2027`,
      lastModified: plannersModified,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: calendarLanguages },
    },
    {
      url: `${baseUrl}/planners`,
      lastModified: plannersModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/case-studies/minex`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/case-studies/flame-and-fork`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/case-studies/urbannest`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ai-services`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ai-readiness`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ai-services/whatsapp-chatbot`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ai-services/workflow-automation`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/ai-services/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/software`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/software/ddm-ic`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/software/pdf-summarizer`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/software/taskmaster-pro`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/roi-calculator`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/industries`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/industries/restaurants`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/industries/real-estate`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/industries/logistics`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/industries/healthcare`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/industries/retail`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/industries/professional-services`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/policies`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...freeWebsiteRoutes,
    ...plannerRoutes,
    ...blogRoutes,
  ]
}
