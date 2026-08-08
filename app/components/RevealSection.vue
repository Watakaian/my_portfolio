<script setup lang="ts">
withDefaults(defineProps<{ delay?: number }>(), { delay: 0 })

const { target, isVisible } = useInView()
</script>

<template>
  <div
    ref="target"
    class="reveal"
    :class="{ 'reveal-visible': isVisible }"
    :style="{ transitionDelay: `${delay}ms` }"
  >
    <slot />
  </div>
</template>
