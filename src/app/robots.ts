import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://studywithdevanshusir.netlify.app'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin/',
        '/teacher/',
        '/student/',
        '/auth/',
        '/premium-lock/',
        '/*?*', // Disallow indexing of search parameter pages to prevent duplicate content
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
