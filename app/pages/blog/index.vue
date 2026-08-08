<script setup lang="ts">
const { data: posts } = await useAsyncData('all-posts', () =>
  queryCollection('blog').where('draft', '=', false).order('date', 'DESC').all()
)

const activeTag = ref<string | null>(null)

const allTags = computed(() => {
  const tags = new Set<string>()
  for (const p of posts.value ?? []) {
    for (const t of p.tags ?? []) tags.add(t)
  }
  return Array.from(tags).sort()
})

const filtered = computed(() => {
  if (!activeTag.value) return posts.value ?? []
  return (posts.value ?? []).filter(p => (p.tags ?? []).includes(activeTag.value!))
})

useSeoMeta({
  title: 'Blog',
  description: 'Notes on backend systems, Kenyan fintech integrations, and things I\'m learning.'
})
</script>

<template>
  <UContainer class="py-16 sm:py-20">
    <StatusStrip
      label="// latest-writing"
      tone="amber"
    />
    <h1 class="mt-3 font-display text-3xl font-semibold text-highlighted sm:text-4xl">
      Blog
    </h1>
    <p class="mt-2 max-w-xl text-sm text-muted">
      Write-ups from whatever I'm building — mostly backend architecture and
      the occasional Kenyan-fintech-integration war story.
    </p>

    <div
      v-if="allTags.length"
      class="mt-6 flex flex-wrap gap-2"
    >
      <UBadge
        :color="activeTag === null ? 'primary' : 'neutral'"
        :variant="activeTag === null ? 'solid' : 'outline'"
        class="cursor-pointer"
        @click="activeTag = null"
      >
        All
      </UBadge>
      <UBadge
        v-for="tag in allTags"
        :key="tag"
        :color="activeTag === tag ? 'primary' : 'neutral'"
        :variant="activeTag === tag ? 'solid' : 'outline'"
        class="cursor-pointer"
        @click="activeTag = activeTag === tag ? null : tag"
      >
        {{ tag }}
      </UBadge>
    </div>

    <div
      v-if="filtered.length"
      class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <PostCard
        v-for="post in filtered"
        :key="post.path"
        :post="post"
      />
    </div>
    <p
      v-else
      class="mt-10 text-sm text-muted"
    >
      No posts match that filter yet.
    </p>
  </UContainer>
</template>
