<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const { site } = useAppConfig()
const toast = useToast()

const schema = z.object({
  name: z.string().min(1, 'Required'),
  email: z.string().email('Enter a valid email'),
  message: z.string().min(10, 'Please say a little more (10+ characters)')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({ name: '', email: '', message: '' })
const submitting = ref(false)

async function onSubmit(event: FormSubmitEvent<Schema>) {
  if (!site.formEndpoint) return

  submitting.value = true
  try {
    await $fetch(site.formEndpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: event.data
    })
    toast.add({ title: 'Message sent', description: 'Thanks — I\'ll reply by email.', color: 'secondary' })
    state.name = ''
    state.email = ''
    state.message = ''
  } catch {
    toast.add({ title: 'Something went wrong', description: 'Please try emailing me directly instead (ianwataka@gmail.com).', color: 'error' })
  } finally {
    submitting.value = false
  }
}

const socialLinks = [
  { label: 'GitHub', icon: 'i-simple-icons-github', to: site.socials.github },
  { label: 'LinkedIn', icon: 'i-simple-icons-linkedin', to: site.socials.linkedin },
  { label: 'X / Twitter', icon: 'i-simple-icons-x', to: site.socials.twitter }
]

useSeoMeta({
  title: 'Contact',
  description: `Get in touch with ${site.name}.`
})
</script>

<template>
  <UContainer class="py-16 sm:py-20">
    <div class="mx-auto max-w-xl">
      <StatusStrip
        label="// get-in-touch"
        class="justify-center text-center"
      />
      <h1 class="mt-3 text-center font-display text-3xl font-semibold text-highlighted sm:text-4xl">
        Let's talk
      </h1>
      <p class="mt-3 text-center text-sm text-muted">
        Roles, freelance work, or just an interesting problem — my inbox is open.
      </p>

      <UForm
        v-if="site.formEndpoint"
        :schema="schema"
        :state="state"
        class="mt-10 space-y-4"
        @submit="onSubmit"
      >
        <UFormField
          label="Name"
          name="name"
        >
          <UInput
            v-model="state.name"
            class="w-full"
            placeholder="Your name"
          />
        </UFormField>
        <UFormField
          label="Email"
          name="email"
        >
          <UInput
            v-model="state.email"
            type="email"
            class="w-full"
            placeholder="you@example.com"
          />
        </UFormField>
        <UFormField
          label="Message"
          name="message"
        >
          <UTextarea
            v-model="state.message"
            class="w-full"
            :rows="5"
            placeholder="What are you building?"
          />
        </UFormField>
        <UButton
          type="submit"
          :loading="submitting"
          block
          size="lg"
        >
          Send message
        </UButton>
      </UForm>

      <UAlert
        v-else
        class="mt-10"
        color="neutral"
        variant="subtle"
        icon="i-lucide-info"
        title="Form not connected yet"
        description="Connection Issues. Please email me directly."
      />

      <USeparator
        class="my-10"
        label="or reach me directly"
      />

      <div class="flex flex-col items-center gap-4">
        <UButton
          :to="`mailto:${site.email}`"
          size="lg"
          icon="i-lucide-mail"
          color="neutral"
          variant="subtle"
        >
          {{ site.email }}
        </UButton>
        <div class="flex gap-2">
          <UButton
            v-for="link in socialLinks"
            :key="link.label"
            :to="link.to"
            target="_blank"
            :icon="link.icon"
            :aria-label="link.label"
            color="neutral"
            variant="ghost"
          />
        </div>
      </div>
    </div>
  </UContainer>
</template>
