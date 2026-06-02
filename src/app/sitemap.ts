import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://studywithdevanshusir.netlify.app'
  const currentDate = new Date()

  const routes = [
    '',
    '/courses',
    '/courses/class-9-it',
    '/courses/class-10-it',
    '/courses/class-11-cs',
    '/courses/class-12-cs',
    '/notes',
    '/practice',
    '/videos',
    '/premium',
    '/about',
    '/contact',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route.startsWith('/courses/') ? 0.9 : 0.7,
  }))
}
