<script setup>
import { groupProfile } from '../data/members'
import BrandLogo from './BrandLogo.vue'
</script>

<template>
  <section class="border-b" style="border-color: var(--line-subtle);">
    <!-- 5人集合キービジュアル（SP 3:2で5人全員の顔を収めつつ、PC 16:9全面ブリード） -->
    <div class="relative w-full aspect-[3/2] sm:aspect-[16/9] max-h-[78vh] overflow-hidden bg-[#D8DFE7]">
      <img
        :src="groupProfile.heroKv"
        :width="groupProfile.heroWidth"
        :height="groupProfile.heroHeight"
        alt="aquratum 5人集合キービジュアル（拝島水道橋・多摩川河川敷）"
        fetchpriority="high"
        decoding="async"
        class="protected-photo w-full h-full object-cover object-[center_22%]"
      />
      <!-- 左下・下端のみに限定した局所コントラスト面（写真中央・顔・赤いアーチには暗幕をかけない） -->
      <div
        class="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0F1722]/75 via-[#0F1722]/25 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        class="absolute bottom-0 left-0 w-full sm:w-auto max-w-xl px-5 sm:px-8 pb-5 sm:pb-7 flex flex-col gap-1.5"
      >
        <BrandLogo tone="light" size="lg" />
        <p class="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-[#F3F2EE]/90">
          PHOTO: {{ groupProfile.locationCredit }}
        </p>
      </div>
    </div>

    <!-- 写真直下の静かな公式3行プロフィール帯（非対称2カラム・ヘアライン罫） -->
    <div class="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-11">
      <div class="grid md:grid-cols-[240px_1fr] gap-5 md:gap-10 items-start">
        <div class="space-y-1.5 font-mono text-[11px] tracking-[0.14em] text-[var(--fg-muted)]">
          <p class="text-[var(--fg-primary)] font-medium">BIOGRAPHY / aquratum</p>
          <p>SINCE {{ groupProfile.since }} / {{ groupProfile.originVenue }}</p>
          <p>LABEL: {{ groupProfile.label }}</p>
        </div>

        <div class="space-y-1.5 text-sm sm:text-[15px] leading-[1.85] text-[var(--fg-primary)] max-w-2xl">
          <p
            v-for="(line, idx) in groupProfile.bioLines"
            :key="idx"
            :class="idx === 2 ? 'font-mono text-xs tracking-[0.12em] text-[var(--fg-muted)] pt-1.5' : ''"
          >
            {{ line }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
