<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { groupProfile } from '../data/members'
import { scheduleList } from '../data/schedule'
import { discographyList } from '../data/discography'
import { newsList } from '../data/news'
import { goodsList } from '../data/goods'
import { introPending } from '../composables/intro'
import EchoLogo from './EchoLogo.vue'

// 写真を5層の水平スライスに分け、スクロールに応じて各層を少しずつ横へずらす（ロゴの「地層シフト」を写真へ展開）
// 厚みの異なる地層として不均等に分割。rest は静止時のずれ（顔にかからない下層だけ）
const SLICES = [
  { from: 0, to: 18, k: -1, rest: 0, step: 0 },
  { from: 18, to: 46, k: 0.35, rest: 0, step: 8 },
  { from: 46, to: 63, k: -0.55, rest: 0, step: 16 },
  { from: 63, to: 86, k: 0.85, rest: -10, step: 6 },
  { from: 86, to: 100, k: -0.7, rest: 22, step: 20 },
]
const SHIFT_PX = 40
// 深くなるほど沈む地色（ページ全体の #F4F5F7→#0F1722 の沈降がFV内で始まる）と、写真側の同じ段階の沈み
const BAND_TONES = ['#F4F5F7', '#ECEFF2', '#E3E8ED', '#DAE1E8', '#D0D9E2']
const TICKS = SLICES.slice(1).map((s) => ({ at: s.from, label: `${String(Math.round(s.from * 1.5)).padStart(3, '0')}m` }))

const nextLive = scheduleList.find((item) => item.isNext) || scheduleList[0]
const latest = discographyList[0]
const depthRange = (s) => `${String(Math.round(s.from * 1.5)).padStart(3, '0')}–${String(Math.round(s.to * 1.5)).padStart(3, '0')}m`

const root = ref(null)
const heroP = ref(0)
const entered = ref(false)
const reducedMotion = ref(false)

const layers = computed(() => [
  { key: 'news', label: 'NEWS', value: `${newsList[0].date} ${newsList[0].category}`, to: '/news' },
  { key: 'members', label: 'MEMBERS', value: '5 / 東京・多摩', to: '/profile' },
  { key: 'latest', label: 'LATEST RELEASE', value: `${latest.title} — ${latest.releaseDate}`, to: '/discography' },
  { key: 'next', label: 'NEXT LIVE', value: `${nextLive.date.slice(5)} ${nextLive.weekday} ${nextLive.venue.name}`, to: `/schedule/${nextLive.id}` },
  { key: 'goods', label: 'GOODS', value: `販売中 ${goodsList.filter((g) => !g.soldOut).length}点`, to: '/goods' },
].map((layer, i) => ({ ...layer, size: SLICES[i].to - SLICES[i].from, depth: depthRange(SLICES[i]) })))

const mediaStyle = computed(() =>
  reducedMotion.value
    ? {}
    : { transform: `translate3d(0, ${(heroP.value * 9).toFixed(2)}%, 0) scale(${(1.06 + heroP.value * 0.05).toFixed(4)})` }
)

const widthScale = ref(1)
function sliceShift(k, rest) {
  const r = rest * widthScale.value
  return reducedMotion.value ? r : r + k * heroP.value * SHIFT_PX * widthScale.value
}

let raf = 0
function measure() {
  raf = 0
  const el = root.value
  if (!el) return
  const h = el.offsetHeight || 1
  heroP.value = Math.min(1, Math.max(0, window.scrollY / h))
  widthScale.value = Math.min(1, el.offsetWidth / 1440)
}
function onScroll() {
  if (!raf) raf = requestAnimationFrame(measure)
}

function enter() {
  requestAnimationFrame(() => {
    entered.value = true
  })
}

watch(introPending, (pending) => {
  if (!pending) enter()
})

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  if (!introPending.value) enter()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <section ref="root" class="hero border-b" :class="{ 'is-entered': entered }" style="border-color: var(--line-subtle);">
    <div class="hero-frame relative xl:grid xl:grid-cols-[minmax(272px,24%)_1fr]">
      <!-- PC：写真の地層と同じ高さで区切った「断面図」帯。各層に深度と導線（ニュース・メンバー・最新作・次の公演・グッズ）を置く -->
      <aside class="hero-band hidden xl:flex flex-col" aria-label="aquratum の現在地">
        <div
          v-for="(layer, i) in layers"
          :key="layer.key"
          class="hero-layer"
          :style="{ flexBasis: `${layer.size}%`, '--i': i, backgroundColor: BAND_TONES[i] }"
        >
          <p class="hero-layer-depth">{{ layer.depth }}</p>
          <component
            :is="layer.to ? 'router-link' : 'div'"
            :to="layer.to"
            class="hero-layer-body"
            :class="{ 'is-link': layer.to }"
          >
            <span class="hero-layer-label">{{ layer.label }}</span>
            <span class="hero-layer-value">{{ layer.value }}</span>
            <span v-if="layer.to" class="hero-layer-arrow" aria-hidden="true">→</span>
          </component>
        </div>
      </aside>

      <!-- 5人集合キービジュアル（SP 3:2で5人全員の顔を収める） -->
      <div class="hero-photo relative w-full aspect-[3/2] sm:aspect-[16/9] max-h-[80vh] overflow-hidden bg-[#D8DFE7]">
        <div class="hero-media absolute inset-0" :style="mediaStyle">
          <div
            v-for="(s, i) in SLICES"
            :key="i"
            class="hero-slice absolute inset-0"
            :style="{
              clipPath: `inset(${s.from}% 0 ${100 - s.to - (i < SLICES.length - 1 ? 0.15 : 0)}% var(--step-x, 0px))`,
              '--i': i,
              '--dir': i % 2 === 0 ? 1 : -1,
              '--step': `${s.step}px`,
            }"
          >
            <div class="hero-slice-inner absolute inset-0" :style="{ transform: `translate3d(${sliceShift(s.k, s.rest).toFixed(2)}px, 0, 0)` }">
              <img
                :src="groupProfile.heroKv"
                :width="groupProfile.heroWidth"
                :height="groupProfile.heroHeight"
                :alt="i === 0 ? 'aquratum 5人集合キービジュアル（拝島水道橋・多摩川河川敷）' : ''"
                :aria-hidden="i === 0 ? undefined : 'true'"
                :fetchpriority="i === 0 ? 'high' : undefined"
                decoding="async"
                class="protected-photo w-full h-full object-cover object-[center_22%]"
              />
            </div>
          </div>
        </div>

        <div class="hero-sink absolute inset-0 pointer-events-none" aria-hidden="true" />

        <!-- 地層の境界線（PCは左の断面図帯から連続）と、帯の無い幅での深度目盛り -->
        <div class="hero-ticks absolute inset-0 pointer-events-none hidden sm:block" aria-hidden="true">
          <span
            v-for="(t, i) in TICKS"
            :key="t.at"
            class="hero-tick"
            :style="{ top: `${t.at}%`, '--i': i }"
          ><span class="hero-tick-label">{{ t.label }}</span></span>
        </div>

        <div
          class="absolute inset-x-0 bottom-0 h-[24%] sm:h-[42%] bg-gradient-to-t from-[#0F1722]/60 via-[#0F1722]/20 sm:from-[#0F1722]/70 sm:via-[#0F1722]/25 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <p class="hero-fade hidden sm:block absolute right-5 sm:right-8 bottom-4 sm:bottom-6 hero-tick-label">
          PHOTO — {{ groupProfile.locationCredit }}
        </p>
      </div>

      <!-- ロゴは写真の下端（＝地表線）をまたぐ。差の合成で、写真上は明、地色上は暗に反転する -->
      <h1 class="hero-mark">
        <EchoLogo parts="word" class="hero-wordmark" label="aquratum" />
      </h1>
    </div>

    <!-- 写真直下の静かな公式3行プロフィール帯（非対称2カラム・ヘアライン罫） -->
    <div class="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-10 sm:pt-24 sm:pb-14">
      <!-- 断面図帯の無い幅：最新作と次の公演だけを地層の行で示す -->
      <div class="grid md:grid-cols-[240px_1fr] gap-5 md:gap-10 items-start">
        <div v-reveal class="space-y-1.5 font-mono text-[11px] tracking-[0.14em] text-[var(--fg-muted)]">
          <p class="text-[var(--fg-primary)] font-medium">BIOGRAPHY / aquratum</p>
          <p>LABEL: {{ groupProfile.label }}</p>
          <p class="sm:hidden">PHOTO: {{ groupProfile.locationCredit }}</p>
        </div>

        <div class="space-y-2 max-w-2xl">
          <p
            v-for="(line, idx) in groupProfile.bioLines"
            :key="idx"
            v-reveal:mask="120 + idx * 110"
            class="jp-phrase"
            :class="idx === 2
              ? 'font-mono text-xs tracking-[0.12em] text-[var(--fg-muted)] pt-1.5'
              : idx === 0
                ? 'text-[17px] sm:text-[21px] leading-[1.7] tracking-[0.02em] text-[var(--fg-primary)]'
                : 'text-sm sm:text-[15px] leading-[1.9] text-[var(--fg-secondary)]'"
          >
            {{ line }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-media {
  will-change: transform;
  transform-origin: 50% 30%;
}
.hero-slice-inner {
  will-change: transform;
}
.hero-slice {
  transform: translate3d(calc(var(--dir) * 3.5%), 0, 0);
  opacity: 0;
  transition:
    transform 1s var(--ease-out) calc(var(--i) * 45ms),
    opacity 0.6s var(--ease-out) calc(var(--i) * 45ms);
}
.is-entered .hero-slice {
  transform: none;
  opacity: 1;
}

.hero {
  background-color: var(--bg-current);
}
.hero-sink {
  background: linear-gradient(180deg, rgba(15, 23, 34, 0) 0%, rgba(15, 23, 34, 0.13) 100%);
}
.hero-band {
  border-right: 1px solid var(--line-subtle);
}
.hero-layer {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-top: 1px solid rgba(59, 70, 82, 0.18);
  padding: 12px clamp(20px, 2.2vw, 32px) 12px;
  min-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: opacity 0.7s var(--ease-out) calc(0.45s + var(--i) * 60ms);
}
.hero-layer:first-child {
  padding-top: 20px;
}
.hero-layer:first-child {
  border-top-color: transparent;
}
.is-entered .hero-layer {
  opacity: 1;
}
.hero-layer-depth {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--fg-muted);
  font-variant-numeric: tabular-nums;
}
.hero-layer-body {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: end;
  column-gap: 12px;
}
.hero-layer-body.is-link:focus-visible {
  outline: 2px solid #3b4652;
  outline-offset: 4px;
}
.hero-layer-body .hero-layer-label {
  grid-column: 1 / -1;
}
.hero-layer-label {
  display: block;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.2em;
  color: var(--fg-secondary);
}
.hero-layer-value {
  display: block;
  margin-top: 2px;
  font-size: 17px;
  font-weight: 300;
  line-height: 1.5;
  color: var(--fg-primary);
  font-variant-numeric: tabular-nums;
}
.hero-layer-body.is-link .hero-layer-value {
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 4px;
  transition: text-decoration-color 0.4s var(--ease-out);
}
.hero-layer-body.is-link:hover .hero-layer-value,
.hero-layer-body.is-link:focus-visible .hero-layer-value {
  text-decoration-color: currentColor;
}
.hero-layer-arrow {
  display: inline-block;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 13px;
  color: var(--fg-muted);
  transition: transform 0.5s var(--ease-out);
}
.hero-layer-body.is-link:hover .hero-layer-arrow {
  transform: translateX(3px);
}
@media (max-width: 639px) {
  .hero-slice {
    --step-x: var(--step);
  }
  .hero-photo {
    background: linear-gradient(180deg, #d0d9e2 0%, #9fb3c2 100%);
  }
}
@media (min-width: 1280px) {
  .hero-tick-label {
    display: none;
  }
  .hero-tick::before {
    background: rgba(243, 242, 238, 0.45);
    transform-origin: left;
  }
}

.hero-tick {
  position: absolute;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0;
  padding-right: clamp(16px, 2.2vw, 32px);
  opacity: 0;
  transition: opacity 0.6s var(--ease-out) calc(0.4s + var(--i) * 60ms);
}
/* 地層の境界線：写真を横切る細い線（静止時にも断面として読める） */
.hero-tick::before {
  content: '';
  flex: 1;
  height: 1px;
  background: rgba(243, 242, 238, 0.45);
  transform-origin: right;
  transform: scaleX(0);
  transition: transform 0.9s var(--ease-inout) calc(0.3s + var(--i) * 60ms);
}
@media (min-width: 640px) {
  p.hero-tick-label {
    display: block;
  }
}
.hero-tick-label {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: #f3f2ee;
  background: rgba(15, 23, 34, 0.62);
  padding: 2px 7px;
}
.is-entered .hero-tick {
  opacity: 1;
}
.is-entered .hero-tick::before {
  transform: scaleX(1);
}

.hero-mark {
  position: absolute;
  left: clamp(20px, 2.2vw, 32px);
  bottom: 0;
  width: min(56vw, 520px);
  margin: 0;
  transform: translateY(50%);
  color: #f3f2ee;
  mix-blend-mode: difference;
  z-index: 2;
  pointer-events: none;
}
@media (min-width: 640px) {
  .hero-mark {
    width: min(38vw, 520px);
  }
}
@media (min-width: 1280px) {
  .hero-mark {
    left: calc(max(272px, 24%) + clamp(20px, 2.2vw, 32px));
    width: min(30vw, 460px);
  }
}
.hero-wordmark {
  --echo-dur: 1s;
  --echo-word: 0;
}
.is-entered .hero-wordmark {
  --echo-word: 1;
}

.hero-fade {
  opacity: 0;
  transform: translate3d(0, 8px, 0);
  transition:
    opacity 0.8s var(--ease-out) 0.5s,
    transform 0.8s var(--ease-out) 0.5s;
}
.is-entered .hero-fade {
  opacity: 1;
  transform: none;
}
.hero-telemetry {
  gap: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .hero-slice,
  .hero-fade {
    transform: none !important;
    opacity: 1 !important;
  }
  .hero-tick {
    opacity: 1 !important;
  }
  .hero-tick::before {
    transform: none !important;
  }
  .hero-wordmark {
    --echo-word: 1;
  }
}
</style>
