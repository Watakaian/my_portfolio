<script setup lang="ts">
const { site, skills } = useAppConfig()

const { data: featuredProjects } = await useAsyncData('home-projects', () =>
  queryCollection('projects').where('featured', '=', true).order('date', 'DESC').limit(4).all()
)

const { data: latestPosts } = await useAsyncData('home-posts', () =>
  queryCollection('blog').where('draft', '=', false).order('date', 'DESC').limit(3).all()
)

useSeoMeta({
  description: site.tagline
})
</script>

<template>
  <div>
    <!-- Hero -->
    <UContainer class="pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div class="flex items-center justify-between gap-12">
        <div class="max-w-2xl">
          <p class="font-mono text-sm text-primary">
            <span class="text-muted">$</span> whoami
          </p>
          <h1 class="mt-4 font-display text-4xl font-semibold tracking-tight text-highlighted sm:text-5xl">
            {{ site.name }}
          </h1>
          <p class="mt-3 font-display text-xl text-toned sm:text-2xl">
            {{ site.role }}
          </p>
          <p class="mt-5 text-base leading-relaxed text-muted">
            I design and build the backend of things - payment integrations, data
            pipelines, and full-stack products - with a particular interest in
            systems that hold up under real-world, real-money conditions.
            Currently based in {{ site.location }}.
          </p>

          <div class="mt-6 flex items-center gap-2 font-mono text-xs text-muted">
            <span class="status-dot" />
            <span>{{ site.availability }}</span>
          </div>

          <div class="mt-8 flex flex-wrap gap-3">
            <UButton
              to="/projects"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
            >
              View projects
            </UButton>
            <UButton
              to="/about"
              size="lg"
              color="neutral"
              variant="subtle"
            >
              About & résumé
            </UButton>
          </div>
        </div>

        <!-- Terminal panel — decorative, hidden below lg to keep mobile simple -->
        <div class="hidden w-full max-w-md shrink-0 lg:block">
          <div class="overflow-hidden rounded-lg border border-default bg-elevated/50 shadow-lg">
            <div class="flex items-center gap-1.5 border-b border-default px-4 py-3">
              <span class="h-2.5 w-2.5 rounded-full bg-error/70" />
              <span class="h-2.5 w-2.5 rounded-full bg-warning/70" />
              <span class="h-2.5 w-2.5 rounded-full bg-secondary/70" />
              <span class="ml-2 font-mono text-xs text-dimmed">guest@ian - zsh</span>
            </div>
            <div class="space-y-2 px-4 py-4 font-mono text-sm leading-relaxed">
              <p><span class="text-primary">guest@ian</span><span class="text-dimmed">:~$</span> whoami</p>
              <p class="text-muted">
                > backend engineer who reads too much about databases
              </p>
              <p class="mt-3">
                <span class="text-primary">guest@ian</span><span class="text-dimmed">:~$</span> cat status.txt
              </p>
              <p class="text-muted">
                > 3rd-year CS student, shipping production systems on the side
              </p>
              <p class="mt-3">
                <span class="text-primary">guest@ian</span><span class="text-dimmed">:~$</span> grep -i "uptime" ./career
              </p>
              <p class="text-muted">
                > 0 downtime incidents. still counting.
              </p>
              <p class="mt-3 flex items-center gap-1">
                <span class="text-primary">guest@ian</span><span class="text-dimmed">:~$</span>
                <span class="ml-1 inline-block h-4 w-2 animate-pulse bg-primary/70 align-middle" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </UContainer>

    <USeparator />

    <!-- Featured projects -->
    <UContainer class="py-16 sm:py-20">
      <RevealSection>
        <div class="flex items-end justify-between gap-4">
          <div>
            <StatusStrip label="// featured-projects" />
            <h2 class="mt-3 font-display text-2xl font-semibold text-highlighted">
              Things I've shipped
            </h2>
          </div>
          <UButton
            to="/projects"
            variant="link"
            color="neutral"
            trailing-icon="i-lucide-arrow-right"
            class="hidden sm:flex"
          >
            All projects
          </UButton>
        </div>
      </RevealSection>

      <div
        v-if="featuredProjects?.length"
        class="mt-8 grid gap-4 sm:grid-cols-2"
      >
        <ProjectCard
          v-for="project in featuredProjects"
          :key="project.path"
          :project="project"
        />
      </div>
      <p
        v-else
        class="mt-8 text-sm text-muted"
      >
        No featured projects yet
      </p>

      <UButton
        to="/projects"
        variant="link"
        color="neutral"
        trailing-icon="i-lucide-arrow-right"
        class="mt-6 sm:hidden"
      >
        All projects
      </UButton>
    </UContainer>

    <USeparator />

    <!-- Skills -->
    <UContainer class="py-16 sm:py-20">
      <RevealSection>
        <StatusStrip
          label="// stack"
          tone="amber"
        />
        <h2 class="mt-3 font-display text-2xl font-semibold text-highlighted">
          What I build with
        </h2>
      </RevealSection>

      <div class="mt-8 grid gap-8 sm:grid-cols-2">
        <div
          v-for="category in skills"
          :key="category.group"
        >
          <h3 class="font-mono text-xs uppercase tracking-wider text-dimmed">
            {{ category.group }}
          </h3>
          <div class="mt-3 flex flex-wrap gap-2">
            <UBadge
              v-for="item in category.items"
              :key="item"
              color="neutral"
              variant="outline"
            >
              {{ item }}
            </UBadge>
          </div>
        </div>
      </div>
    </UContainer>

    <USeparator />

    <!-- About teaser -->
    <UContainer class="py-16 sm:py-20">
      <RevealSection>
        <UPageCard
          variant="subtle"
          class="sm:flex sm:items-center sm:justify-between sm:gap-6"
        >
          <div>
            <StatusStrip label="// about" />
            <h2 class="mt-3 font-display text-2xl font-semibold text-highlighted">
              Third-year CS student, working developer
            </h2>
            <p class="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              I split my time between coursework and building production systems
              solo — from hospital management modernization to M-Pesa payment
              integrations. The résumé and full story live on the about page.
            </p>
          </div>
          <UButton
            to="/about"
            class="mt-6 sm:mt-0 sm:shrink-0"
            color="neutral"
            variant="solid"
            trailing-icon="i-lucide-arrow-right"
          >
            Read more
          </UButton>
        </UPageCard>
      </RevealSection>
    </UContainer>

    <USeparator />

    <!-- Blog teaser -->
    <UContainer
      v-if="latestPosts?.length"
      class="py-16 sm:py-20"
    >
      <RevealSection>
        <div class="flex items-end justify-between gap-4">
          <div>
            <StatusStrip
              label="// latest-writing"
              tone="amber"
            />
            <h2 class="mt-3 font-display text-2xl font-semibold text-highlighted">
              From the blog
            </h2>
          </div>
          <UButton
            to="/blog"
            variant="link"
            color="neutral"
            trailing-icon="i-lucide-arrow-right"
            class="hidden sm:flex"
          >
            All posts
          </UButton>
        </div>
      </RevealSection>

      <div class="mt-8 grid gap-4 sm:grid-cols-3">
        <PostCard
          v-for="post in latestPosts"
          :key="post.path"
          :post="post"
        />
      </div>
    </UContainer>

    <USeparator />

    <!-- Contact CTA -->
    <UContainer class="py-20 sm:py-28">
      <RevealSection>
        <div class="text-center">
          <StatusStrip
            label="// get-in-touch"
            class="justify-center"
          />
          <h2 class="mt-3 font-display text-3xl font-semibold text-highlighted sm:text-4xl">
            Have something worth building?
          </h2>
          <p class="mx-auto mt-3 max-w-md text-sm text-muted">
            I'm open to junior/mid backend and full-stack roles, freelance work,
            and interesting collaborations.
          </p>
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <UButton
              to="/contact"
              size="lg"
              trailing-icon="i-lucide-arrow-right"
            >
              Get in touch
            </UButton>
            <UButton
              :to="`mailto:${site.email}`"
              size="lg"
              color="neutral"
              variant="subtle"
              icon="i-lucide-mail"
            >
              Email me
            </UButton>
          </div>
        </div>
      </RevealSection>
    </UContainer>
  </div>
</template>
