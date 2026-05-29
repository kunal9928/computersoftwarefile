import { createFileRoute } from '@tanstack/react-router'
import { getStore } from '@netlify/blobs'
import { db } from '../../../db/index.js'
import { softwares } from '../../../db/schema.js'
import { desc } from 'drizzle-orm'

export const Route = createFileRoute('/api/softwares')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url)
        const search = url.searchParams.get('search') || ''
        const category = url.searchParams.get('category') || ''

        let query = db.select().from(softwares).$dynamic()

        const all = await db.select().from(softwares).orderBy(desc(softwares.createdAt))

        const filtered = all.filter((s) => {
          const matchSearch =
            !search ||
            s.name.toLowerCase().includes(search.toLowerCase()) ||
            s.description.toLowerCase().includes(search.toLowerCase())
          const matchCat = !category || s.category === category
          return matchSearch && matchCat
        })

        return Response.json(filtered)
      },

      POST: async ({ request }) => {
        const adminKey = process.env.ADMIN_KEY || 'admin123'
        const authHeader = request.headers.get('x-admin-key')
        if (authHeader !== adminKey) {
          return Response.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const formData = await request.formData()
        const file = formData.get('file') as File | null
        const name = formData.get('name') as string
        const description = formData.get('description') as string
        const version = formData.get('version') as string
        const category = formData.get('category') as string

        if (!file || !name) {
          return Response.json({ error: 'File and name are required' }, { status: 400 })
        }

        const fileKey = `software-files/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`
        const store = getStore({ name: 'software-files', consistency: 'strong' })
        const buffer = await file.arrayBuffer()
        await store.set(fileKey, buffer)

        const [inserted] = await db
          .insert(softwares)
          .values({
            name,
            description: description || '',
            version: version || '1.0.0',
            category: category || 'Utility',
            fileName: file.name,
            fileKey,
            fileSize: file.size,
            downloadCount: 0,
          })
          .returning()

        return Response.json(inserted, { status: 201 })
      },
    },
  },
})
