<script setup lang="ts">
const { site } = useAppConfig()

const links = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' }
]

useHead({
  meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
  link: [{ rel: 'icon', href: '/favicon.ico' }],
  htmlAttrs: { lang: 'en' }
})

useSeoMeta({
  titleTemplate: title => (title ? `${title} · ${site.name}` : `${site.name} — ${site.role}`),
  ogSiteName: site.name,
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <UHeader :ui="{ root: 'border-b border-default/60' }">
      <template #title>
        <NuxtLink
          to="/"
          class="font-display text-base font-semibold text-highlighted"
        >
          {{ site.name }}
        </NuxtLink>
      </template>

      <UNavigationMenu :items="links.map(l => ({ label: l.label, to: l.to }))" />

      <template #right>
        <UColorModeButton />
        <UButton
          :to="site.socials.github"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>

      <template #body>
        <UNavigationMenu
          :items="links.map(l => ({ label: l.label, to: l.to }))"
          orientation="vertical"
          class="-mx-2.5"
        />
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

    <USeparator />

    <UFooter>
      <template #left>
        <div class="flex items-center gap-2 font-mono text-xs text-muted">
          <span class="status-dot" />
          <span>{{ site.availability }} · {{ site.location }}</span>
        </div>
      </template>

      <template #right>
        <p class="text-sm text-muted">
          © {{ new Date().getFullYear() }} {{ site.name }}
        </p>
      </template>
    </UFooter>
  </UApp>
</template>
