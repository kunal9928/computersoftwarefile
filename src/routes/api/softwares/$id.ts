import { createFileRoute } from '@tanstack/react-router'
import { getStore } from '@netlify/blobs'
import { db } from '../../../../db/index.js'
import { softwares } from '../../../../db/schema.js'
import { eq } from 'drizzle-orm'

export const Route = createFileRoute('/api/softwares/$id')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const id = parseInt(params.id)
        const [software] = await db.select().from(softwares).where(eq(softwares.id, id))
        if (!software) return Response.json({ error: 'Not found' }, { status: 404 })
        return Response.json(software)
      },

      DELETE: async ({ request, params }) => {
        const adminKey = process.env.ADMIN_KEY || 'admin123'
        const authHeader = request.headers.get('x-admin-key')
        if (authHeader !== adminKey) {
          return Response.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const id = parseInt(params.id)
        const [software] = await db.select().from(softwares).where(eq(softwares.id, id))
        if (!software) return Response.json({ error: 'Not found' }, { status: 404 })

        const store = getStore('software-files')
        await store.delete(software.fileKey)
        await db.delete(softwares).where(eq(softwares.id, id))

        return new Response(null, { status: 204 })
      },
    },
  },
})
