<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { introPending, finishIntro } from '../composables/intro'
import { groupProfile, members } from '../data/members'
import EchoLogo from './EchoLogo.vue'

const MIN_MS = 1900
const MAX_MS = 3400
const EXIT_MS = 1100

const visible = ref(introPending.value)
const progress = ref(0)
const assembled = ref(false)
const exiting = ref(false)
const viewportH = ref(typeof window !== 'undefined' ? window.innerHeight : 800)

const bands = [
  { tone: '#2F3B4A' },
  { tone: '#26313F' },
  { tone: '#1D2734' },
  { tone: '#161F2A' },
  { tone: '#0F1722' },
]

const depthText = computed(() => String(Math.round((1 - progress.value) * 150)).padStart(3, '0'))
const surfaced = computed(() => progress.value >= 1)
// 水位線は画面の78%→14%の範囲を上昇（四隅の表記と重ならない帯）
const lineY = computed(() => viewportH.value * (0.78 - progress.value * 0.64))
const filledSegments = computed(() => Math.min(members.length, Math.floor(progress.value * members.length + 0.0001)))

let raf = 0
let startedAt = 0
let assetsReady = false
let finished = false
let exitTimer = 0

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function preloadAssets() {
  const img = new Image()
  img.src = groupProfile.heroKv
  const imgReady = img.decode ? img.decode().catch(() => {}) : Promise.resolve()
  const fontsReady = document.fonts?.ready ?? Promise.resolve()
  Promise.all([imgReady, fontsReady]).then(() => {
    assetsReady = true
  })
}

function tick(now) {
  if (!startedAt) startedAt = now
  const elapsed = now - startedAt
  const timeT = easeInOut(Math.min(1, elapsed / MIN_MS))
  const ready = assetsReady || elapsed >= MAX_MS
  progress.value = ready ? timeT : Math.min(timeT, 0.88)
  if (progress.value >= 1) {
    raf = 0
    window.setTimeout(beginExit, 260)
    return
  }
  raf = requestAnimationFrame(tick)
}

function beginExit() {
  if (finished) return
  finished = true
  if (raf) cancelAnimationFrame(raf)
  progress.value = 1
  exiting.value = true
  finishIntro()
  exitTimer = window.setTimeout(() => {
    visible.value = false
  }, EXIT_MS)
}

function skip() {
  beginExit()
}

function onKey(e) {
  if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skip()
}

function onResize() {
  viewportH.value = window.innerHeight
}

onMounted(() => {
  if (!visible.value) return
  preloadAssets()
  window.setTimeout(() => {
    assembled.value = true
  }, 80)
  raf = requestAnimationFrame(tick)
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize, { passive: true })
})

onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf)
  window.clearTimeout(exitTimer)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div
    v-if="visible"
    class="intro"
    :class="{ 'is-assembled': assembled, 'is-exiting': exiting, 'is-surfaced': surfaced }"
    role="status"
    aria-live="polite"
    @click="skip"
  >
    <span class="sr-only">aquratum official website を読み込んでいます</span>

    <div class="intro-bands" aria-hidden="true">
      <div
        v-for="(band, i) in bands"
        :key="i"
        class="intro-band"
        :style="{ backgroundColor: band.tone, '--i': i, '--dir': i % 2 === 0 ? -1 : 1 }"
      />
    </div>

    <div class="intro-ui" aria-hidden="true">
      <div class="intro-water" :style="{ transform: `translate3d(0, ${lineY}px, 0)` }">
        <span class="intro-water-line" />
        <span class="intro-water-label">
          <span class="intro-depth">{{ depthText }}</span><span class="intro-unit">m</span>
          <span class="intro-depth-note">{{ surfaced ? 'SURFACE' : 'DEPTH' }}</span>
        </span>
      </div>

      <div class="intro-corner intro-corner--tl">
        <p>DEEPWATER TAPES</p>
        <p class="intro-muted">AQR / OFFICIAL WEBSITE</p>
      </div>
      <div class="intro-corner intro-corner--tr">
        <p>35.7056°N 139.3536°E</p>
        <p class="intro-muted">AKISHIMA — TAMA — TOKYO</p>
      </div>

      <div class="intro-mark">
        <EchoLogo decorative class="intro-logo" />
        <p class="intro-since">since {{ groupProfile.since }}</p>
      </div>

      <div class="intro-corner intro-corner--br">
        <ul class="intro-segments">
          <li
            v-for="(m, i) in members"
            :key="m.id"
            :class="{ 'is-filled': i < filledSegments }"
            :style="{ '--c': m.color.hex }"
          />
        </ul>
        <p class="intro-muted">TAP TO SKIP</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  color: #f3f2ee;
  cursor: pointer;
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
}

.intro-bands {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-rows: repeat(5, 1fr);
}
.intro-band {
  position: relative;
  transition: transform 0.95s var(--ease-inout) calc(var(--i) * 55ms);
  will-change: transform;
}
.intro-band + .intro-band {
  box-shadow: inset 0 1px 0 rgba(159, 179, 194, 0.1);
}
.is-exiting .intro-band {
  transform: translate3d(calc(var(--dir) * 101%), 0, 0);
}

.intro-ui {
  position: absolute;
  inset: 0;
  transition: opacity 0.4s var(--ease-out);
}
.is-exiting .intro-ui {
  opacity: 0;
}

.intro-water {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  will-change: transform;
}
.intro-water-line {
  display: block;
  height: 1px;
  background: linear-gradient(90deg, rgba(159, 179, 194, 0.95), rgba(159, 179, 194, 0.35) 60%, rgba(159, 179, 194, 0.08));
}
.intro-water-label {
  position: absolute;
  left: clamp(20px, 4vw, 56px);
  top: 12px;
  display: flex;
  align-items: baseline;
  gap: 2px;
  font-variant-numeric: tabular-nums;
}
.intro-depth {
  font-size: clamp(40px, 6vw, 84px);
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.02em;
}
.intro-unit {
  font-size: 14px;
  color: #a8b6c6;
}
.intro-depth-note {
  margin-left: 14px;
  font-size: 10px;
  letter-spacing: 0.24em;
  color: #a8b6c6;
}

.intro-corner {
  position: absolute;
  font-size: 10px;
  letter-spacing: 0.2em;
  line-height: 1.9;
  opacity: 0;
  transition: opacity 0.8s var(--ease-out) 0.25s;
}
.is-assembled .intro-corner {
  opacity: 1;
}
.intro-corner--tl {
  top: clamp(20px, 3vw, 36px);
  left: clamp(20px, 4vw, 56px);
}
.intro-corner--tr {
  top: clamp(20px, 3vw, 36px);
  right: clamp(20px, 4vw, 56px);
  text-align: right;
}
.intro-corner--br {
  right: clamp(20px, 4vw, 56px);
  bottom: clamp(20px, 3vw, 36px);
  text-align: right;
}
.intro-muted {
  color: #a8b6c6;
}

.intro-mark {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: min(60vw, 360px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.intro-logo {
  width: 100%;
  --echo-dur: 0.9s;
  --echo-step: 0.2s;
  --echo-a: 0;
  --echo-1: 0;
  --echo-2: 0;
  --echo-3: 0;
  --echo-word: 0;
}
.is-assembled .intro-logo {
  --echo-a: 1;
  --echo-1: 1;
  --echo-2: 1;
  --echo-3: 1;
  --echo-word: 1;
}
.intro-since {
  font-size: 10px;
  letter-spacing: 0.24em;
  color: #a8b6c6;
  opacity: 0;
  transition: opacity 0.8s var(--ease-out) 0.7s;
}
.is-assembled .intro-since {
  opacity: 1;
}

.intro-segments {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
  margin-bottom: 10px;
}
.intro-segments li {
  width: 34px;
  height: 4px;
  background: rgba(159, 179, 194, 0.22);
  position: relative;
  overflow: hidden;
}
.intro-segments li::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--c);
  box-shadow: inset 0 0 0 0.5px rgba(243, 242, 238, 0.35);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease-out);
}
.intro-segments li.is-filled::after {
  transform: scaleX(1);
}

@media (max-width: 640px) {
  .intro-corner--tr p:first-child {
    display: none;
  }
}
</style>
