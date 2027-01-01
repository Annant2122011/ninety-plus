import type { MetadataRoute } from 'next'
import { getEvents, getNews, getPlayers } from '@/lib/cms'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NEXT_PUBLIC_SITE_URL

  if (!baseUrl) return []

  const [news, players, events] = await Promise.all([getNews(), getPlayers(), getEvents()])
  const routes: MetadataRoute.Sitemap = [
    '',
    '/news',
    '/players',
    '/events',
    '/codes',
    '/lineup',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: 'daily',
    priority: path === '' ? 1 : 0.7,
  }))

  return routes.concat(
    news.map((entry) => ({
      url: `${baseUrl}/news/${entry.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    players.map((entry) => ({
      url: `${baseUrl}/players/${entry.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    })),
    events.map((entry) => ({
      url: `${baseUrl}/events/${entry.slug}`,
      changeFrequency: 'daily' as const,
      priority: 0.6,
    })),
  )
}
