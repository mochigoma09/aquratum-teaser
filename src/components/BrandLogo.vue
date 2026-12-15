<template>
  <span class="brand inline-flex items-center select-none" :class="[colorClass, sizeClass]" role="img" aria-label="aquratum">
    <span class="brand-mark" :style="{ '--src': `url(${markSrc})` }" aria-hidden="true" />
    <span class="brand-word" :style="{ '--src': `url(${wordSrc})` }" aria-hidden="true" />
  </span>
</template>

<script setup>
import { computed } from 'vue'
import markSrc from '../assets/images/logo/mark.webp'
import wordSrc from '../assets/images/logo/wordmark.webp'

const props = defineProps({
  tone: {
    type: String,
    default: 'adaptive', // 'adaptive' | 'light' | 'dark'
  },
  size: {
    type: String,
    default: 'md', // 'sm' | 'md' | 'lg'
  },
})

const colorClass = computed(() => {
  if (props.tone === 'light') return 'text-[#F3F2EE]'
  if (props.tone === 'dark') return 'text-[#1B4850]'
  return 'text-[var(--logo)] transition-colors duration-200'
})

const sizeClass = computed(() => {
  if (props.size === 'sm') return 'h-5'
  if (props.size === 'lg') return 'h-9 sm:h-11'
  return 'h-6 sm:h-7'
})
</script>

<style scoped>
.brand {
  gap: 0.32em;
}
.brand-mark,
.brand-word {
  display: block;
  height: 100%;
  background-color: currentColor;
  -webkit-mask: var(--src) center / contain no-repeat;
  mask: var(--src) center / contain no-repeat;
}
.brand-mark {
  aspect-ratio: 360 / 258;
}
.brand-word {
  height: 62%;
  aspect-ratio: 1656 / 355;
}
</style>
