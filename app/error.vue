<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number, statusMessage?: string } }>()

const { site } = useAppConfig()

useSeoMeta({ title: props.error.statusCode === 404 ? 'Page not found' : 'Something went wrong' })
</script>

<template>
  <UApp>
    <UContainer class="flex min-h-screen flex-col items-center justify-center text-center">
      <p class="font-mono text-sm text-primary">
        <span class="text-muted">$</span> curl -I {{ $route.fullPath }}
      </p>
      <h1 class="mt-4 font-display text-5xl font-semibold text-highlighted">
        {{ error.statusCode }}
      </h1>
      <p class="mt-3 max-w-sm text-sm text-muted">
        {{ error.statusCode === 404 ? "That route doesn't exist." : (error.statusMessage || 'Something went wrong.') }}
      </p>
      <UButton
        to="/"
        class="mt-8"
        icon="i-lucide-arrow-left"
      >
        Back to {{ site.name }}
      </UButton>
    </UContainer>
  </UApp>
</template>
