<script setup lang="ts">
defineProps<{
  project: {
    path: string
    title: string
    summary: string
    stack?: string[]
    status?: 'shipped' | 'in-progress' | 'archived'
    date: string
  }
}>()

const statusLabel: Record<string, string> = {
  'shipped': 'Shipped',
  'in-progress': 'In progress',
  'archived': 'Archived'
}
</script>

<template>
  <UPageCard
    :to="project.path"
    :title="project.title"
    :description="project.summary"
    spotlight
    spotlight-color="primary"
    class="h-full"
  >
    <template #header>
      <div class="flex items-center justify-between">
        <UBadge
          :color="project.status === 'shipped' ? 'secondary' : 'neutral'"
          variant="subtle"
          size="sm"
        >
          {{ statusLabel[project.status ?? 'shipped'] }}
        </UBadge>
        <span class="font-mono text-xs text-dimmed">{{ project.date }}</span>
      </div>
    </template>

    <template #footer>
      <div class="flex flex-wrap gap-1.5">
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
    </template>
  </UPageCard>
</template>
