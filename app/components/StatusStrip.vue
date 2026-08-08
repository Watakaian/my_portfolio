<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    tone?: 'terracotta' | 'amber'
  }>(),
  { tone: 'terracotta' }
)
</script>

<template>
  <div class="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
    <span
      class="status-dot"
      :class="{ 'status-dot--amber': tone === 'terracotta' }"
    />
    <span>{{ label }}</span>
  </div>
</template>
