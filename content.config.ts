import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        summary: z.string(),
        cover: z.string().optional(),
        role: z.string().optional(),
        date: z.string(),
        stack: z.array(z.string()).default([]),
        status: z.enum(['shipped', 'in-progress', 'archived']).default('shipped'),
        featured: z.boolean().default(false),
        links: z
          .object({
            repo: z.string().optional(),
            live: z.string().optional()
          })
          .optional()
      })
    }),

    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        title: z.string(),
        summary: z.string(),
        cover: z.string().optional(),
        date: z.string(),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false)
      })
    })
  }
})
