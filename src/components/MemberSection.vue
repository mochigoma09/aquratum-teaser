<script setup>
import { ref } from 'vue'
import { members } from '../data/members'
import StrataHeading from './StrataHeading.vue'

defineProps({
  source: {
    type: String,
    default: 'home',
  },
})

// 1人＝1層。深度順（No.順）に積み、層ごとに少しずつ横へずらす。センター（白瀬なぎ）の層だけ厚くする
const ROLE = {
  shizuku: 'INNER L',
  nagi: 'CENTER',
  fumi: 'INNER R',
  sena: 'OUTER L',
  rei: 'OUTER R',
}
// 層ごとの写真の横位置（％）。顔の位置が層ごとに左右へずれ、地層の横ずれとして読める
const SHIFT = [0, 30, 12, 38, 6]
const FOCUS = { shizuku: '50% 19%', nagi: '50% 21%', fumi: '50% 22%', sena: '50% 22%', rei: '50% 24%' }

const layers = members.map((m, i) => ({
  member: m,
  role: ROLE[m.id] || '',
  shift: SHIFT[i] || 0,
  tint: hexToRgba(m.color.hex === '#2B3E50' ? lift(m.color.hex) : m.color.hex === '#E8E6DF' ? '#C9C5B9' : m.color.hex, m.color.hex === '#2B3E50' ? 0.22 : 0.3),
  edge: lift(m.color.hex === '#E8E6DF' ? '#C9C5B9' : m.color.hex),
  focus: FOCUS[m.id] || '50% 22%',
  line: m.color.hex === '#E8E6DF' ? '#C9C5B9' : m.color.hex,
}))

const active = ref('')

function lift(hex) {
  const n = parseInt(hex.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c, i) => Math.round(c + ([243, 242, 238][i] - c) * 0.3))
  return `#${ch.map((c) => c.toString(16).padStart(2, '0')).join('')}`
}

function hexToRgba(hex, a) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}
</script>

<template>
  <section class="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-5 mb-2">
      <div class="space-y-3">
        <StrataHeading text="Members" :delay="100" />
      </div>
      <div v-reveal="200" class="flex flex-col sm:items-end gap-3">
        <router-link
          to="/profile"
          class="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] px-4 py-2.5 border transition-colors hover:bg-[var(--fg-primary)] hover:text-[var(--bg-current)]"
          style="border-color: var(--line-subtle);"
        >
          ALL PROFILE &amp; PHOTOS →
        </router-link>
      </div>
    </div>

    <ol class="strata-list border-b" style="border-color: var(--line-subtle);">
      <li
        v-for="(layer, idx) in layers"
        :key="layer.member.id"
        v-reveal="idx * 90"
        class="strata-row border-t"
        :class="{ 'is-center': layer.role === 'CENTER' }"
        style="border-color: var(--line-subtle);"
      >
        <router-link
          :to="`/profile/${layer.member.id}?from=${source}`"
          class="strata-link group"
          @mouseenter="active = layer.member.id"
          @mouseleave="active = ''"
          @focus="active = layer.member.id"
          @blur="active = ''"
        >
          <div class="strata-meta" :style="{ '--tint': layer.tint, '--edge': layer.edge }">
            <h3 class="strata-name">{{ layer.member.nameJa }}</h3>
            <p class="font-mono text-[11px] tracking-[0.06em] text-[var(--fg-muted)]">{{ layer.member.nameRomaji }}</p>
            <p class="strata-color font-mono text-[11px] tracking-[0.14em] text-[var(--fg-secondary)]">
              <span class="strata-swatch" :style="{ backgroundColor: layer.line }" aria-hidden="true" />
              {{ layer.member.color.name }}
            </p>
          </div>

          <div class="strata-photo" :style="{ '--shift': `${layer.shift}%`, '--tint': layer.tint, '--line': layer.line }">
            <img
              :src="layer.member.images.portrait"
              width="896"
              height="1200"
              :alt="`${layer.member.nameJa}（${layer.member.nameRomaji}）`"
              loading="lazy"
              decoding="async"
              class="strata-img protected-photo"
              :style="{ objectPosition: layer.focus }"
            />
            <div class="strata-live" :class="{ 'is-on': active === layer.member.id }" aria-hidden="true">
              <img
                :src="layer.member.images.stage"
                width="1000"
                height="1333"
                alt=""
                loading="lazy"
                decoding="async"
                class="strata-img protected-photo"
                style="object-position: 50% 24%;"
              />
            </div>
            <span class="strata-cta font-mono" aria-hidden="true">PROFILE →</span>
          </div>
        </router-link>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.strata-link {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  padding: 18px 0;
}
.strata-meta {
  position: relative;
  display: grid;
  gap: 3px;
  align-content: start;
  padding: 14px 16px;
  background: var(--tint);
  box-shadow: inset 2px 0 0 var(--edge);
}
.strata-name {
  margin-top: 4px;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: var(--fg-primary);
}
.strata-color {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}
.strata-swatch {
  width: 18px;
  height: 3px;
}
.strata-photo {
  position: relative;
  height: 104px;
  overflow: hidden;
  background: #d8dfe7;
}
.is-center .strata-photo {
  height: 176px;
}
.strata-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.2s var(--ease-out);
}
.group:hover .strata-photo > .strata-img,
.group:focus-visible .strata-photo > .strata-img {
  transform: scale(1.04);
}
/* ホバー：担当色の水位が先に上がり、追ってライブ写真が立ち上がる */
.strata-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--line);
  mix-blend-mode: multiply;
  opacity: 0.55;
  transform: translate3d(0, 101%, 0);
  transition: transform 0.6s var(--ease-inout);
  pointer-events: none;
}
.group:hover .strata-photo::after,
.group:focus-visible .strata-photo::after {
  transform: translate3d(0, -101%, 0);
  transition-duration: 1.1s;
}
.strata-live {
  position: absolute;
  inset: 0;
  clip-path: inset(100% 0 0 0);
  transition: clip-path 0.9s var(--ease-inout) 0.12s;
}
.strata-live.is-on {
  clip-path: inset(0 0 0 0);
}
.strata-cta {
  position: absolute;
  right: 12px;
  bottom: 10px;
  padding: 3px 8px;
  font-size: 11px;
  letter-spacing: 0.16em;
  color: #f3f2ee;
  background: rgba(15, 23, 34, 0.62);
  opacity: 0;
  transform: translate3d(-6px, 0, 0);
  transition:
    opacity 0.5s var(--ease-out),
    transform 0.5s var(--ease-out);
}
.group:hover .strata-cta,
.group:focus-visible .strata-cta {
  opacity: 1;
  transform: none;
}
.group:focus-visible {
  outline: 2px solid #9fb3c2;
  outline-offset: 4px;
}

@media (min-width: 768px) {
  .strata-link {
    grid-template-columns: 240px 1fr;
    gap: 28px;
    align-items: stretch;
    padding: 22px 0;
  }
  .strata-photo {
    width: 62%;
    height: 150px;
    margin-left: var(--shift);
  }
  .is-center .strata-photo {
    width: 78%;
    margin-left: 11%;
    height: 214px;
  }
}
</style>
