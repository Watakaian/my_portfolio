<script setup lang="ts">
const route = useRoute()

const { data: project } = await useAsyncData(`project-${route.params.slug}`, () =>
  queryCollection('projects').path(route.path).first()
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

const statusLabel: Record<string, string> = {
  'shipped': 'Shipped',
  'in-progress': 'In progress',
  'archived': 'Archived'
}

useSeoMeta({
  title: project.value.title,
  description: project.value.summary
})
</script>

<template>
  <UContainer
    v-if="project"
    class="py-16 sm:py-20"
  >
    <UBreadcrumb
      :items="[{ label: 'Projects', to: '/projects' }, { label: project.title }]"
      class="mb-8"
    />

    <div class="flex flex-wrap items-center gap-2">
      <UBadge
        :color="project.status === 'shipped' ? 'secondary' : 'neutral'"
        variant="subtle"
      >
        {{ statusLabel[project.status ?? 'shipped'] }}
      </UBadge>
      <span class="font-mono text-xs text-dimmed">{{ project.date }}</span>
    </div>

    <h1 class="mt-4 font-display text-3xl font-semibold text-highlighted sm:text-4xl">
      {{ project.title }}
    </h1>
    <p class="mt-3 max-w-2xl text-base text-muted">
      {{ project.summary }}
    </p>

    <div class="mt-5 flex flex-wrap gap-1.5">
      <UBadge
        v-for="tech in project.stack ?? []"
        :key="tech"
        color="neutral"
        variant="outline"
        size="sm"
      >
        {{ tech }}
      </UBadge>
    </div>

    <div
      v-if="project.links?.repo || project.links?.live"
      class="mt-6 flex flex-wrap gap-3"
    >
      <UButton
        v-if="project.links?.live"
        :to="project.links.live"
        target="_blank"
        icon="i-lucide-external-link"
        color="neutral"
        variant="subtle"
      >
        Live
      </UButton>
      <UButton
        v-if="project.links?.repo"
        :to="project.links.repo"
        target="_blank"
        icon="i-simple-icons-github"
        color="neutral"
        variant="subtle"
      >
        Source
      </UButton>
    </div>

    <USeparator class="my-10" />

    <ContentRenderer
      :value="project"
      class="prose prose-invert max-w-none"
    />
  </UContainer>
</template>
