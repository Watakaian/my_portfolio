<script setup lang="ts">
const { data: projects } = await useAsyncData('all-projects', () =>
  queryCollection('projects').order('date', 'DESC').all()
)

const activeTag = ref<string | null>(null)

const allTags = computed(() => {
  const tags = new Set<string>()
  for (const p of projects.value ?? []) {
    for (const t of p.stack ?? []) tags.add(t)
  }
  return Array.from(tags).sort()
})

const filtered = computed(() => {
  if (!activeTag.value) return projects.value ?? []
  return (projects.value ?? []).filter(p => (p.stack ?? []).includes(activeTag.value!))
})

useSeoMeta({
  title: 'Projects',
  description: 'A list of things I\'ve built — mostly backend-heavy, full-stack projects.'
})
</script>

<template>
  <UContainer class="py-16 sm:py-20">
    <StatusStrip label="// featured-projects" />
    <h1 class="mt-3 font-display text-3xl font-semibold text-highlighted sm:text-4xl">
      Projects
    </h1>
    <p class="mt-2 max-w-xl text-sm text-muted">
      Everything here started as a real problem — a hospital's legacy database,
      a club that needed a home, a payment flow that had to work the first time.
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
      class="mt-8 grid gap-4 sm:grid-cols-2"
    >
      <ProjectCard
        v-for="project in filtered"
        :key="project.path"
        :project="project"
      />
    </div>
    <p
      v-else
      class="mt-10 text-sm text-muted"
    >
      No projects match that filter yet.
    </p>
  </UContainer>
</template>
