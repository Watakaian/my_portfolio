<script setup lang="ts">
defineProps<{
  post: {
    path: string
    title: string
    summary: string
    tags?: string[]
    date: string
  }
}>()

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
</script>

<template>
  <UPageCard
    :to="post.path"
    :title="post.title"
    :description="post.summary"
    spotlight
    spotlight-color="secondary"
    class="h-full"
  >
    <template #header>
      <span class="font-mono text-xs text-dimmed">{{ formatDate(post.date) }}</span>
    </template>

    <template #footer>
      <div class="flex flex-wrap gap-1.5">
        <UBadge
          v-for="tag in post.tags ?? []"
          :key="tag"
          color="neutral"
          variant="outline"
          size="sm"
        >
          {{ tag }}
        </UBadge>
      </div>
    </template>
  </UPageCard>
</template>
