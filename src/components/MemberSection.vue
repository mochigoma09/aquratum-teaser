<script setup>
import { members } from '../data/members'
import MemberCard from './MemberCard.vue'

defineProps({
  source: {
    type: String,
    default: 'home',
  },
})

const firstPair = members.slice(0, 2)
const secondRow = members.slice(2)
</script>

<template>
  <section class="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
    <!-- 上段：エディトリアル非対称グリッド（見出し＋01/02） -->
    <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-end mb-4 sm:mb-6">
      <div class="col-span-2 lg:col-span-1 flex flex-col justify-between h-full pb-2 lg:pb-4 border-b lg:border-b-0" style="border-color: var(--line-subtle);">
        <div class="space-y-3">
          <p class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">
            04 / PROFILE
          </p>
          <h2 class="text-2xl sm:text-3xl font-normal tracking-tight text-[var(--fg-primary)]">
            Members
          </h2>
          <p class="text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)] max-w-xs">
            Uniform: Suburban Hydrology<br />
            各メンバーのプロフィールと「NOTE / 5 TRACKS」を公開しています。
          </p>
        </div>

        <div class="pt-5">
          <router-link
            to="/profile"
            class="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] px-4 py-2 border transition-colors hover:bg-[#0F1722] hover:text-[#F3F2EE]"
            style="border-color: var(--line-subtle);"
          >
            ALL PROFILE &amp; PHOTOS →
          </router-link>
        </div>
      </div>

      <MemberCard
        v-for="m in firstPair"
        :key="m.id"
        :member="m"
        :source="source"
      />
    </div>

    <!-- 下段：03 / 04 / 05（SPでは2列＋最終5人目ワイドでリズムを保持） -->
    <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      <div
        v-for="(m, idx) in secondRow"
        :key="m.id"
        :class="idx === 2 ? 'col-span-2 sm:col-span-1 lg:col-span-1 max-w-[260px] sm:max-w-none w-full mx-auto sm:mx-0' : ''"
      >
        <MemberCard :member="m" :source="source" />
      </div>
    </div>
  </section>
</template>
