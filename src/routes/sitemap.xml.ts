import { createFileRoute } from '@tanstack/react-router'
import { db } from '../../db/index.js'
import { softwares } from '../../db/schema.js'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin
        const all = await db.select({ id: softwares.id }).from(softwares)

        const urls = [
          `<url><loc>${origin}/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>`,
          ...all.map(
            (s) =>
              `<url><loc>${origin}/software/${s.id}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`,
          ),
        ].join('\n  ')

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls}
</urlset>`

        return new Response(xml, {
          headers: { 'Content-Type': 'application/xml' },
        })
      },
    },
  },
})
