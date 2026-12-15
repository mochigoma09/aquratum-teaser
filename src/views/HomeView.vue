<script setup>
import { ref, computed } from 'vue'
import { scheduleList } from '../data/schedule'
import { discographyList } from '../data/discography'
import { newsList } from '../data/news'
import { downloadIcsEvent } from '../utils/ics'
import HeroSection from '../components/HeroSection.vue'
import MemberSection from '../components/MemberSection.vue'
import FlyerPreviewModal from '../components/FlyerPreviewModal.vue'

const nextLive = computed(() => scheduleList.find((item) => item.isNext) || scheduleList[0])
const latestRelease = computed(() => discographyList[0])
const latestNews = computed(() => newsList.slice(0, 3))
const flyerTarget = ref(null)
</script>

<template>
  <div>
    <HeroSection />

    <!-- PICKUP: 非対称 7:5 グリッド（NEXT LIVE & LATEST RELEASE） -->
    <section
      class="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 border-b"
      style="border-color: var(--line-subtle);"
    >
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- 左 7col: NEXT LIVE -->
        <div v-if="nextLive" class="lg:col-span-7 space-y-4">
          <div class="flex items-baseline justify-between border-b pb-2.5" style="border-color: var(--line-subtle);">
            <div class="flex items-baseline gap-3">
              <span class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">01 / PICKUP</span>
              <h2 class="text-xl sm:text-2xl font-normal tracking-tight text-[var(--fg-primary)]">
                Next Live
              </h2>
            </div>
            <router-link
              to="/schedule"
              class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors"
            >
              ALL SCHEDULE →
            </router-link>
          </div>

          <div
            class="border p-5 sm:p-6 space-y-4"
            style="border-color: var(--line-subtle); background-color: var(--surface-panel);"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-2 border-b pb-3" style="border-color: var(--line-subtle);">
              <p class="font-mono text-2xl sm:text-3xl font-light tracking-tight text-[var(--fg-primary)]">
                {{ nextLive.date }}
                <span class="text-xs font-normal ml-1 text-[var(--fg-muted)]">{{ nextLive.weekday }}</span>
              </p>
              <div class="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em]">
                <span class="px-2 py-0.5 border text-[var(--fg-secondary)]" style="border-color: var(--line-subtle);">
                  {{ nextLive.typeLabel }}
                </span>
                <span class="px-2 py-0.5 bg-[#2B3E50] text-[#F3F2EE]">
                  {{ nextLive.status }}
                </span>
              </div>
            </div>

            <div class="space-y-1.5">
              <h3 class="text-base sm:text-lg font-medium leading-snug text-[var(--fg-primary)]">
                {{ nextLive.title }}
              </h3>
              <p class="text-sm font-medium text-[var(--fg-secondary)]">
                @ {{ nextLive.venue.name }}
                <span class="font-mono text-[11px] font-normal text-[var(--fg-muted)] ml-1.5">
                  ({{ nextLive.venue.area }})
                </span>
              </p>
            </div>

            <dl class="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs pt-1 text-[var(--fg-secondary)]">
              <div class="flex gap-2">
                <dt class="font-mono text-[11px] text-[var(--fg-muted)] shrink-0">TIME</dt>
                <dd class="font-mono">OPEN {{ nextLive.open }} / START {{ nextLive.start }}</dd>
              </div>
              <div class="flex gap-2">
                <dt class="font-mono text-[11px] text-[var(--fg-muted)] shrink-0">STAGE</dt>
                <dd>{{ nextLive.appearance }}</dd>
              </div>
              <div class="flex gap-2 sm:col-span-2">
                <dt class="font-mono text-[11px] text-[var(--fg-muted)] shrink-0">MERCH</dt>
                <dd>{{ nextLive.merch.type }} {{ nextLive.merch.time }}</dd>
              </div>
              <div class="flex gap-2 sm:col-span-2">
                <dt class="font-mono text-[11px] text-[var(--fg-muted)] shrink-0">PRICE</dt>
                <dd>{{ nextLive.price.summary }}</dd>
              </div>
              <div v-if="nextLive.bonus" class="flex gap-2 sm:col-span-2">
                <dt class="font-mono text-[11px] text-[var(--fg-muted)] shrink-0">BONUS</dt>
                <dd>{{ nextLive.bonus }}</dd>
              </div>
            </dl>

            <div class="flex flex-wrap items-center gap-2 pt-2 font-mono text-[11px]">
              <a
                v-if="nextLive.ticket.url"
                :href="nextLive.ticket.url"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2.5 bg-[#0F1722] text-[#F3F2EE] font-medium tracking-[0.14em] hover:bg-[#2B3E50] transition-colors"
              >
                RESERVE — {{ nextLive.ticket.vendor }} ↗
              </a>
              <button
                type="button"
                class="px-3.5 py-2.5 border text-[var(--fg-primary)] hover:bg-[#3B4652] hover:text-[#F3F2EE] transition-colors tracking-[0.12em]"
                style="border-color: var(--line-subtle);"
                @click="flyerTarget = nextLive"
              >
                FLYER / TT
              </button>
              <button
                type="button"
                class="px-3 py-2.5 border text-[var(--fg-primary)] hover:bg-[#3B4652] hover:text-[#F3F2EE] transition-colors tracking-[0.12em]"
                style="border-color: var(--line-subtle);"
                @click="downloadIcsEvent(nextLive)"
              >
                + .ICS
              </button>
              <router-link
                :to="`/schedule/${nextLive.id}`"
                class="ml-auto px-3 py-2 text-[var(--fg-muted)] hover:text-[var(--fg-primary)] underline underline-offset-4 tracking-[0.12em]"
              >
                DETAIL →
              </router-link>
            </div>
          </div>
        </div>

        <!-- 右 5col: LATEST RELEASE -->
        <div v-if="latestRelease" class="lg:col-span-5 space-y-4">
          <div class="flex items-baseline justify-between border-b pb-2.5" style="border-color: var(--line-subtle);">
            <div class="flex items-baseline gap-3">
              <span class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">02 / RELEASE</span>
              <h2 class="text-xl sm:text-2xl font-normal tracking-tight text-[var(--fg-primary)]">
                Discography
              </h2>
            </div>
            <router-link
              to="/discography"
              class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors"
            >
              DISCOGRAPHY →
            </router-link>
          </div>

          <router-link
            to="/discography"
            class="group block border p-5 sm:p-6 transition-colors"
            style="border-color: var(--line-subtle); background-color: var(--surface-panel);"
          >
            <div class="grid grid-cols-[112px_1fr] sm:grid-cols-[128px_1fr] gap-5 items-start">
              <div class="aspect-square overflow-hidden border bg-[#D8DFE7]" style="border-color: var(--line-subtle);">
                <img
                  :src="latestRelease.cover"
                  width="800"
                  height="800"
                  :alt="`${latestRelease.title} ジャケット`"
                  loading="lazy"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div class="space-y-2 min-w-0">
                <div class="flex flex-wrap items-center gap-1.5 font-mono text-[10px] tracking-[0.16em]">
                  <span class="px-2 py-0.5 bg-[#3B4652] text-[#F3F2EE]">{{ latestRelease.badge }}</span>
                  <span class="text-[var(--fg-muted)]">{{ latestRelease.catalogNo }}</span>
                </div>
                <h3 class="text-base sm:text-lg font-medium text-[var(--fg-primary)] leading-snug">
                  {{ latestRelease.title }}
                </h3>
                <p class="font-mono text-[11px] text-[var(--fg-muted)]">
                  {{ latestRelease.releaseDate }} RELEASE
                </p>
                <p class="text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {{ latestRelease.specNote }}
                </p>
              </div>
            </div>

            <div class="mt-4 pt-3 border-t flex items-center justify-between font-mono text-[11px]" style="border-color: var(--line-subtle);">
              <span class="text-[var(--fg-muted)]">{{ latestRelease.priceLabel }}</span>
              <span class="text-[var(--fg-primary)] group-hover:translate-x-0.5 transition-transform">
                TRACKLIST &amp; STREAM →
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 03 / NEWS: ヘアライン行リスト（カード囲い無し） -->
    <section
      class="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 border-b"
      style="border-color: var(--line-subtle);"
    >
      <div class="grid md:grid-cols-[240px_1fr] gap-6 md:gap-10 items-start">
        <div class="space-y-2">
          <p class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">03 / NEWS</p>
          <h2 class="text-2xl sm:text-3xl font-normal tracking-tight text-[var(--fg-primary)]">
            Updates
          </h2>
          <div class="pt-2">
            <router-link
              to="/news"
              class="font-mono text-[11px] tracking-[0.18em] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] underline underline-offset-4"
            >
              ALL NEWS →
            </router-link>
          </div>
        </div>

        <ul class="divide-y border-y" style="border-color: var(--line-subtle); --tw-divide-opacity: 1;">
          <li
            v-for="item in latestNews"
            :key="item.id"
            class="border-[var(--line-subtle)]"
          >
            <router-link
              :to="`/news/${item.id}`"
              class="group py-4 sm:py-5 grid sm:grid-cols-[164px_1fr_auto] gap-2 sm:gap-5 items-baseline hover:opacity-80 transition-opacity"
            >
              <div class="flex items-center gap-2.5 font-mono text-[11px]">
                <time class="text-[var(--fg-muted)]">{{ item.date }}</time>
                <span
                  class="px-1.5 py-0.5 text-[9px] tracking-[0.16em] border text-[var(--fg-secondary)]"
                  style="border-color: var(--line-subtle);"
                >
                  {{ item.category }}
                </span>
              </div>
              <h3 class="text-sm sm:text-[15px] font-normal leading-relaxed text-[var(--fg-primary)]">
                {{ item.title }}
              </h3>
              <span class="hidden sm:inline font-mono text-xs text-[var(--fg-muted)] group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </router-link>
          </li>
        </ul>
      </div>
    </section>

    <!-- 04 / PROFILE -->
    <MemberSection source="home" />

    <FlyerPreviewModal :event="flyerTarget" @close="flyerTarget = null" />
  </div>
</template>
