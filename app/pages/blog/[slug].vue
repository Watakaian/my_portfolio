<script setup lang="ts">
const route = useRoute()

const { data: post } = await useAsyncData(`post-${route.params.slug}`, () =>
  queryCollection('blog').path(route.path).first()
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

useSeoMeta({
  title: post.value.title,
  description: post.value.summary
})
</script>

<template>
  <UContainer
    v-if="post"
    class="py-16 sm:py-20"
  >
    <UBreadcrumb
      :items="[{ label: 'Blog', to: '/blog' }, { label: post.title }]"
      class="mb-8"
    />

    <span class="font-mono text-xs text-dimmed">{{ formatDate(post.date) }}</span>

    <h1 class="mt-3 font-display text-3xl font-semibold text-highlighted sm:text-4xl">
      {{ post.title }}
    </h1>
    <p class="mt-3 max-w-2xl text-base text-muted">
      {{ post.summary }}
    </p>

    <div class="mt-5 flex flex-wrap gap-1.5">
      <UBadge
        v-for="tag in post.tags"
        :key="tag"
        color="neutral"
        variant="outline"
        size="sm"
      >
        {{ tag }}
      </UBadge>
    </div>

    <USeparator class="my-10" />

    <ContentRenderer
      :value="post"
      class="prose prose-invert max-w-none"
    />
  </UContainer>
</template>
