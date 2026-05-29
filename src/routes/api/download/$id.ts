import { createFileRoute } from '@tanstack/react-router'
import { getStore } from '@netlify/blobs'
import { db } from '../../../../db/index.js'
import { softwares } from '../../../../db/schema.js'
import { eq, sql } from 'drizzle-orm'

export const Route = createFileRoute('/api/download/$id')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const id = parseInt(params.id)
        const [software] = await db.select().from(softwares).where(eq(softwares.id, id))
        if (!software) return Response.json({ error: 'Not found' }, { status: 404 })

        const store = getStore({ name: 'software-files', consistency: 'strong' })
        const blob = await store.get(software.fileKey, { type: 'blob' })
        if (!blob) return Response.json({ error: 'File not found' }, { status: 404 })

        await db
          .update(softwares)
          .set({ downloadCount: sql`${softwares.downloadCount} + 1` })
          .where(eq(softwares.id, id))

        const arrayBuffer = await blob.arrayBuffer()

        return new Response(arrayBuffer, {
          headers: {
            'Content-Type': 'application/octet-stream',
            'Content-Disposition': `attachment; filename="${software.fileName}"`,
            'Content-Length': String(software.fileSize),
          },
        })
      },
    },
  },
})
