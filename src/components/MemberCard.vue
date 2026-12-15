<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  member: {
    type: Object,
    required: true,
  },
  source: {
    type: String,
    default: 'home',
  },
  photoSrc: {
    type: String,
    default: '',
  },
  photoWidth: {
    type: Number,
    default: 896,
  },
  photoHeight: {
    type: Number,
    default: 1200,
  },
  photoTag: {
    type: String,
    default: '',
  },
})

const isHovered = ref(false)

const activeSrc = computed(() => props.photoSrc || props.member.images.portrait)
const detailPath = computed(() => `/profile/${props.member.id}?from=${props.source}`)
</script>

<template>
  <router-link
    :to="detailPath"
    class="group block border transition-colors duration-200 focus-visible:outline-none"
    style="border-color: var(--line-subtle);"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    @focusin="isHovered = true"
    @focusout="isHovered = false"
  >
    <!-- 縦3:4 ポートレート -->
    <div class="relative aspect-[3/4] w-full overflow-hidden bg-[#D8DFE7]">
      <!-- 上端 2px メンバーくすみカラーライン -->
      <div
        class="absolute top-0 inset-x-0 h-[3px] z-10"
        :style="{ backgroundColor: member.color.hex }"
        aria-hidden="true"
      />
      <img
        :src="activeSrc"
        :width="photoWidth"
        :height="photoHeight"
        :alt="`${member.nameJa}（${member.nameRomaji}）`"
        loading="lazy"
        decoding="async"
        class="protected-photo w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
      <span
        v-if="photoTag"
        class="absolute bottom-2 left-2 px-2 py-0.5 bg-[#0F1722]/80 text-[#F3F2EE] font-mono text-[9px] tracking-[0.16em]"
      >
        {{ photoTag }}
      </span>
    </div>

    <!-- 情報帯：ホバー/フォーカス時にくすみカラーシアーが静かに滲む -->
    <div
      class="relative px-3.5 py-3.5 border-t transition-colors duration-300"
      :style="{
        borderColor: 'var(--line-subtle)',
        backgroundColor: isHovered ? member.color.sheerBg : 'var(--surface-panel)',
      }"
    >
      <div class="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-[var(--fg-muted)]">
        <span>{{ member.no }}</span>
        <span class="inline-flex items-center gap-1.5 min-w-0">
          <span
            class="w-2.5 h-2.5 shrink-0 border border-[#3B4652]/40"
            :style="{ backgroundColor: member.color.hex }"
            aria-hidden="true"
          />
          <span class="truncate">{{ member.color.name }}</span>
        </span>
      </div>

      <h3 class="mt-1.5 text-base font-medium tracking-wide text-[var(--fg-primary)] leading-snug">
        {{ member.nameJa }}
      </h3>
      <p class="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)] mt-0.5">
        {{ member.nameRomaji }}
      </p>
    </div>
  </router-link>
</template>
