<template>
  <span class="inline-flex items-center select-none" :class="colorClass">
    <svg
      :class="sizeClass"
      viewBox="0 0 228 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="aquratum"
    >
      <!-- 上層（地層シフト +0.9px） -->
      <g clip-path="url(#stratum-top)">
        <text
          x="1.1"
          y="30"
          font-family="Inter, sans-serif"
          font-size="31"
          font-weight="300"
          letter-spacing="5.5"
          fill="currentColor"
        >aquratum</text>
      </g>
      <!-- 下層 -->
      <g clip-path="url(#stratum-bottom)">
        <text
          x="0"
          y="30"
          font-family="Inter, sans-serif"
          font-size="31"
          font-weight="300"
          letter-spacing="5.5"
          fill="currentColor"
        >aquratum</text>
      </g>
      <!-- 極細貫通水平ライン（地層・水面屈折） -->
      <line
        x1="0"
        y1="21.5"
        x2="222"
        y2="21.5"
        stroke="currentColor"
        stroke-opacity="0.42"
        stroke-width="0.75"
      />
      <defs>
        <clipPath id="stratum-top">
          <rect x="0" y="0" width="228" height="21" />
        </clipPath>
        <clipPath id="stratum-bottom">
          <rect x="0" y="22.1" width="228" height="20" />
        </clipPath>
      </defs>
    </svg>
  </span>
</template>

<script setup>
import { computed } from 'vue'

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
  if (props.tone === 'dark') return 'text-[#0F1722]'
  return 'text-[var(--fg-primary)] transition-colors duration-200'
})

const sizeClass = computed(() => {
  if (props.size === 'sm') return 'h-5 w-auto'
  if (props.size === 'lg') return 'h-9 sm:h-11 w-auto'
  return 'h-6 sm:h-7 w-auto'
})
</script>
