import { createServerFn } from '@tanstack/react-start'
import { db } from '../../db/index.js'
import { softwares } from '../../db/schema.js'
import { eq, desc } from 'drizzle-orm'
import type { Software } from '../../db/schema.js'

export const getSoftwares = createServerFn({ method: 'GET' }).handler(async () => {
  return db.select().from(softwares).orderBy(desc(softwares.createdAt))
})

export const getSoftware = createServerFn({ method: 'GET' })
  .inputValidator((data: { id: number }) => data)
  .handler(async ({ data }) => {
    const [software] = await db.select().from(softwares).where(eq(softwares.id, data.id))
    return software || null
  })
