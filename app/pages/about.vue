<script setup lang="ts">
const { site } = useAppConfig()

const timeline = [
  {
    date: '2024 — Present',
    title: 'Junior Developer (solo/freelance)',
    description: 'Building full-stack systems for Kenyan organisations — payment integrations, legacy-system modernization, and internal tools — end to end, solo.',
    icon: 'i-lucide-server'
  },
  {
    date: '2024 — Present',
    title: 'BSc Computer Science, Year 3',
    description: 'Coursework spanning database systems, logic programming, and software engineering, alongside the club\'s software engineering group.',
    icon: 'i-lucide-graduation-cap'
  },
  {
    date: '2023',
    title: 'Started building in public',
    description: 'First full-stack projects — moved from coursework exercises to real, deployed systems with real users.',
    icon: 'i-lucide-rocket'
  }
]

const focusAreas = [
  {
    icon: 'i-lucide-database',
    title: 'Backend & data',
    description: 'Django REST Framework, relational schema design, and migrating legacy systems without downtime.'
  },
  {
    icon: 'i-lucide-credit-card',
    title: 'Payments & integrations',
    description: 'Safaricom Daraja (M-Pesa STK Push), webhook-driven flows, and reconciliation that has to be right.'
  },
  {
    icon: 'i-lucide-layout-panel-left',
    title: 'Full-stack delivery',
    description: 'Vue 3, Nuxt, and SvelteKit front ends wired to the backend systems above — one person, whole product.'
  }
]

useSeoMeta({
  title: 'About',
  description: `About ${site.name} — ${site.role}, based in ${site.location}.`
})
</script>

<template>
  <UContainer class="py-16 sm:py-20">
    <StatusStrip label="// about" />
    <h1 class="mt-3 font-display text-3xl font-semibold text-highlighted sm:text-4xl">
      About
    </h1>
    <p class="mt-4 max-w-2xl text-base leading-relaxed text-muted">
      I'm {{ site.name }}, a second-year Computer Science student in
      {{ site.location }} who also works as a junior developer, building
      production systems solo. My coursework and my client work feed each
      other — database theory shows up in schema decisions the next day, and
      real deployment problems make the theory stick.
    </p>
    <p class="mt-4 max-w-2xl text-base leading-relaxed text-muted">
      I gravitate toward the backend: the part of the system that has to be
      correct even when nobody's watching, whether that's a payment webhook
      or a decade of hospital records being migrated live.
    </p>

    <div class="mt-6">
      <UButton
        to="/resume.pdf"
        target="_blank"
        icon="i-lucide-download"
        color="neutral"
        variant="subtle"
      >
        Download résumé (PDF)
      </UButton>
    </div>

    <USeparator class="my-12" />

    <StatusStrip
      label="// focus-areas"
      tone="amber"
    />
    <h2 class="mt-3 font-display text-2xl font-semibold text-highlighted">
      Where I spend my time
    </h2>
    <div class="mt-6 grid gap-4 sm:grid-cols-3">
      <UPageCard
        v-for="area in focusAreas"
        :key="area.title"
        :icon="area.icon"
        :title="area.title"
        :description="area.description"
      />
    </div>

    <USeparator class="my-12" />

    <StatusStrip label="// timeline" />
    <h2 class="mt-3 font-display text-2xl font-semibold text-highlighted">
      So far
    </h2>
    <UTimeline
      :items="timeline"
      class="mt-6"
    />
  </UContainer>
</template>
