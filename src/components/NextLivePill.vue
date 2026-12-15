<template>
  <div
    v-if="nextLive"
    class="pill-dock xl:hidden fixed bottom-0 inset-x-0 z-40 pointer-events-none"
    :class="{ 'is-hidden': hidden && !expanded }"
    style="padding-bottom: env(safe-area-inset-bottom, 0px);"
    @focusin="pinned = true"
    @focusout="pinned = false"
  >
    <div class="max-w-3xl mx-auto px-3 sm:px-6 pb-2.5 sm:pb-3.5 pointer-events-auto">
      <!-- 展開パネル -->
      <div
        v-if="expanded"
        class="mb-1.5 bg-[#0F1722]/95 backdrop-blur-md text-[#F3F2EE] border border-slate-700 p-4 sm:p-5 space-y-3.5 shadow-2xl"
        role="region"
        aria-label="直近ライブクイック詳細"
      >
        <div class="flex items-start justify-between gap-3 border-b border-slate-700/80 pb-2.5">
          <div>
            <p class="font-mono text-[11px] tracking-[0.2em] text-[#9FB3C2]">
              NEXT LIVE — {{ nextLive.typeLabel }}
            </p>
            <h3 class="text-sm sm:text-base font-medium mt-0.5 leading-snug">
              {{ nextLive.title }}
            </h3>
          </div>
          <button
            type="button"
            class="font-mono text-[11px] tracking-[0.16em] text-slate-300 hover:text-white px-2 py-0.5 border border-slate-700"
            @click="expanded = false"
          >
            CLOSE ×
          </button>
        </div>

        <dl class="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
          <div class="flex gap-3">
            <dt class="font-mono text-slate-400 w-16 shrink-0">DATE</dt>
            <dd class="font-mono text-slate-100">
              {{ nextLive.date.slice(5) }} ({{ nextLive.weekday }}) OPEN {{ nextLive.open }} / START {{ nextLive.start }}
            </dd>
          </div>
          <div class="flex gap-3">
            <dt class="font-mono text-slate-400 w-16 shrink-0">STAGE</dt>
            <dd class="text-slate-100">
              出演 {{ nextLive.appearance }} / {{ nextLive.merch.type }} {{ nextLive.merch.time }}
            </dd>
          </div>
          <div class="flex gap-3">
            <dt class="font-mono text-slate-400 w-16 shrink-0">VENUE</dt>
            <dd class="text-slate-200">
              {{ nextLive.venue.name }}
              <span class="block text-[11px] text-slate-400">{{ nextLive.venue.address }}</span>
            </dd>
          </div>
          <div class="flex gap-3">
            <dt class="font-mono text-slate-400 w-16 shrink-0">TICKET</dt>
            <dd class="text-slate-200">
              {{ nextLive.price.summary }}
              <span v-if="nextLive.bonus" class="block text-[11px] text-[#9FB3C2] mt-0.5">{{ nextLive.bonus }}</span>
            </dd>
          </div>
        </dl>

        <div class="border-l-2 border-[#9FB3C2] pl-3 py-1 text-[11px] text-slate-300 font-mono leading-relaxed">
          ACCESS NOTE: {{ nextLive.accessNote }}
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 font-mono text-[11px]">
          <button
            type="button"
            class="border border-slate-600 py-2 text-slate-200 hover:border-slate-400 hover:text-white transition-colors"
            @click="copyVenueAddress"
          >
            {{ copied ? 'COPIED' : 'COPY ADDRESS' }}
          </button>
          <button
            type="button"
            class="border border-slate-600 py-2 text-slate-200 hover:border-slate-400 hover:text-white transition-colors"
            @click="downloadIcsEvent(nextLive)"
          >
            + SAVE .ICS
          </button>
          <router-link
            :to="`/schedule/${nextLive.id}`"
            class="border border-slate-600 py-2 text-center text-slate-200 hover:border-slate-400 hover:text-white transition-colors"
            @click="expanded = false"
          >
            DETAIL &amp; FLYER
          </router-link>
          <a
            v-if="nextLive.ticket.url"
            :href="nextLive.ticket.url"
            target="_blank"
            rel="noopener noreferrer"
            class="bg-[#F3F2EE] text-[#0F1722] py-2 text-center font-medium tracking-[0.12em] hover:bg-white transition-colors"
          >
            RESERVE ({{ nextLive.ticket.vendor }}) ↗
          </a>
        </div>
      </div>

      <!-- 常時表示フロストピルバー -->
      <button
        type="button"
        class="w-full bg-[#0F1722]/95 backdrop-blur-md text-[#F3F2EE] border border-slate-700/90 px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-3 text-left hover:border-slate-500 transition-colors shadow-lg"
        :aria-expanded="expanded ? 'true' : 'false'"
        @click="expanded = !expanded"
      >
        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <span class="w-1.5 h-1.5 bg-[#9FB3C2] shrink-0" aria-hidden="true" />
          <span class="font-mono text-[11px] sm:text-[11px] tracking-[0.16em] text-[#9FB3C2] shrink-0">
            NEXT LIVE:
          </span>
          <span class="font-mono text-[11px] sm:text-xs tracking-wider text-white truncate">
            {{ nextLive.date.slice(5) }} {{ nextLive.weekday }} @{{ nextLive.venue.name }}
          </span>
          <span class="hidden sm:inline text-xs text-slate-300 truncate">
            — {{ nextLive.title }}
          </span>
        </div>
        <span class="font-mono text-[11px] tracking-[0.18em] px-2 py-0.5 border border-slate-600 text-slate-200 shrink-0">
          {{ expanded ? 'CLOSE' : 'DETAIL' }}
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { scheduleList } from '../data/schedule'
import { downloadIcsEvent } from '../utils/ics'

const route = useRoute()
const expanded = ref(false)
const copied = ref(false)
const pinned = ref(false)
const scrollHidden = ref(true)

// 本文と衝突させない：FV表示中・下方向へ読み進めている間・フッター付近では退避し、上スクロールで戻す
const hidden = computed(() => scrollHidden.value && !pinned.value)

let lastY = 0
let travel = 0
let raf = 0
function evaluate() {
  raf = 0
  const y = window.scrollY
  const vh = window.innerHeight
  const doc = document.documentElement
  const remaining = doc.scrollHeight - (y + vh)
  const fvLimit = route.path === '/' ? vh * 0.75 : 160
  const delta = y - lastY
  lastY = y
  travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta
  if (y < fvLimit || remaining < 360) {
    scrollHidden.value = true
  } else if (travel > 24) {
    scrollHidden.value = true
  } else if (travel < -24) {
    scrollHidden.value = false
  }
}
function onScroll() {
  if (!raf) raf = requestAnimationFrame(evaluate)
}

onMounted(() => {
  lastY = window.scrollY
  evaluate()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  if (raf) cancelAnimationFrame(raf)
})

const nextLive = computed(() => scheduleList.find((item) => item.isNext) || scheduleList[0])

async function copyVenueAddress() {
  if (!nextLive.value) return
  const text = `${nextLive.value.venue.name} ${nextLive.value.venue.address}`
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<style scoped>
.pill-dock {
  transition:
    transform 0.6s var(--ease-out),
    opacity 0.4s var(--ease-out);
}
.pill-dock.is-hidden {
  transform: translate3d(0, 130%, 0);
  opacity: 0;
  visibility: hidden;
  transition:
    transform 0.5s var(--ease-inout),
    opacity 0.3s var(--ease-inout),
    visibility 0s linear 0.5s;
}
</style>
