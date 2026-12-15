<template>
  <!-- 固定背景レイヤー：スクロール進捗 --p に応じて #F4F5F7 → #3B4652 → #0F1722 へ沈降 -->
  <div class="stratum-bg-layer" aria-hidden="true">
    <!-- PC外縁のみの地層ドリフト帯（中央1040pxの本文領域はCSS mask-imageで完全に透明化） -->
    <div class="stratum-side-bands">
      <div
        class="stratum-drift-shape absolute -left-16 top-[14%] w-[26vw] h-[34vh] border-t border-r transition-colors duration-200"
        :style="{
          borderColor: isDeep ? 'rgba(159, 179, 194, 0.28)' : 'rgba(59, 70, 82, 0.20)',
          background: isDeep
            ? 'linear-gradient(180deg, rgba(159,179,194,0.10) 0%, rgba(15,23,34,0) 100%)'
            : 'linear-gradient(180deg, rgba(159,179,194,0.22) 0%, rgba(244,245,247,0) 100%)',
          transform: reducedMotion ? 'none' : `translate3d(${progress * 22}vw, ${progress * -70}px, 0)`,
        }"
      />
      <div
        class="stratum-drift-shape absolute -right-12 bottom-[12%] w-[24vw] h-[38vh] border-b border-l transition-colors duration-200"
        :style="{
          borderColor: isDeep ? 'rgba(159, 179, 194, 0.26)' : 'rgba(59, 70, 82, 0.18)',
          background: isDeep
            ? 'linear-gradient(0deg, rgba(59,70,82,0.24) 0%, rgba(15,23,34,0) 100%)'
            : 'linear-gradient(0deg, rgba(59,70,82,0.13) 0%, rgba(244,245,247,0) 100%)',
          transform: reducedMotion ? 'none' : `translate3d(${progress * -20}vw, ${progress * 60}px, 0)`,
        }"
      />
    </div>
  </div>

  <!-- 画面右端 1px垂直テレメトリゲージ (DEPTH: 000m〜150m, 1280px以上で本文レーン外に配置) -->
  <aside
    class="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none select-none"
    aria-hidden="true"
  >
    <span
      class="font-mono text-[10px] tracking-[0.2em] [writing-mode:vertical-rl]"
      :class="isDeep ? 'text-slate-200' : 'text-slate-700'"
    >
      DEPTH: {{ depthText }}m
    </span>
    <div
      class="w-px h-36 relative overflow-hidden"
      :class="isDeep ? 'bg-slate-600/60' : 'bg-slate-400/50'"
    >
      <div
        class="absolute top-0 left-0 w-px"
        :class="isDeep ? 'bg-[#F3F2EE]' : 'bg-[#0F1722]'"
        :style="{ height: `${Math.min(100, Math.max(5, progress * 100))}%` }"
      />
    </div>
    <span
      class="font-mono text-[9px] tracking-[0.18em] [writing-mode:vertical-rl]"
      :class="isDeep ? 'text-slate-300' : 'text-slate-700'"
    >
      {{ routeCode }}
    </span>
  </aside>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const progress = ref(0)
const reducedMotion = ref(false)

// 0.0〜1.0 のスクロール進捗に対して #F4F5F7 -> #D0D9E2 -> #233040 -> #0F1722 を線形補間
const STOPS = [
  { p: 0.0, rgb: [244, 245, 247] }, // #F4F5F7 (000m: オフホワイト)
  { p: 0.46, rgb: [208, 217, 226] }, // #D0D9E2 (069m: ペールスレート)
  { p: 0.48, rgb: [35, 48, 64] },    // #233040 (072m: ダークスレート - 文字反転境界と同期)
  { p: 1.0, rgb: [15, 23, 34] },     // #0F1722 (150m: ディープネイビー)
]

function interpolateColor(t) {
  const clamped = Math.max(0, Math.min(1, t))
  for (let i = 0; i < STOPS.length - 1; i++) {
    const a = STOPS[i]
    const b = STOPS[i + 1]
    if (clamped >= a.p && clamped <= b.p) {
      const local = (clamped - a.p) / (b.p - a.p || 1)
      const r = Math.round(a.rgb[0] + (b.rgb[0] - a.rgb[0]) * local)
      const g = Math.round(a.rgb[1] + (b.rgb[1] - a.rgb[1]) * local)
      const bl = Math.round(a.rgb[2] + (b.rgb[2] - a.rgb[2]) * local)
      return `rgb(${r}, ${g}, ${bl})`
    }
  }
  return '#0F1722'
}

const isDeep = computed(() => !reducedMotion.value && progress.value >= 0.47)
const depthMeters = computed(() => Math.round(progress.value * 150))
const depthText = computed(() => String(depthMeters.value).padStart(3, '0'))

const routeCode = computed(() => {
  const p = route.path
  if (p === '/') return '01_HOM'
  if (p.startsWith('/news')) return '02_NWS'
  if (p.startsWith('/schedule')) return '03_SCH'
  if (p.startsWith('/profile')) return '04_PRF'
  if (p.startsWith('/discography')) return '05_DSC'
  if (p.startsWith('/goods')) return '06_GDS'
  if (p.startsWith('/rule')) return '07_RUL'
  if (p.startsWith('/contact')) return '08_CNT'
  return '00_AQR'
})

function syncCssVariables() {
  const root = document.documentElement
  const p = reducedMotion.value ? 0 : progress.value
  root.style.setProperty('--p', p.toFixed(4))
  root.style.setProperty('--drift', `${(p * 120).toFixed(1)}px`)
  root.style.setProperty('--bg-current', interpolateColor(p))
  root.dataset.depthPhase = isDeep.value ? 'deep' : 'light'
}

function updateScroll() {
  const doc = document.documentElement
  const max = doc.scrollHeight - doc.clientHeight
  progress.value = max > 40 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
  syncCssVariables()
}

let mql = null
let resizeObserver = null
function onMotionChange(e) {
  reducedMotion.value = e.matches
  syncCssVariables()
}

watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    updateScroll()
    requestAnimationFrame(() => {
      updateScroll()
    })
  }
)

onMounted(() => {
  mql = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = mql.matches
  if (mql.addEventListener) {
    mql.addEventListener('change', onMotionChange)
  }
  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => updateScroll())
    resizeObserver.observe(document.body)
  }
  updateScroll()
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('resize', updateScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('resize', updateScroll)
  if (resizeObserver) {
    resizeObserver.disconnect()
  }
  if (mql && mql.removeEventListener) {
    mql.removeEventListener('change', onMotionChange)
  }
})
</script>
