<script setup>
import { ref, computed } from 'vue'
import { newsList } from '../data/news'

const categories = ['ALL', 'LIVE', 'RELEASE', 'INFO']
const selectedCategory = ref('ALL')

const filteredNews = computed(() => {
  if (selectedCategory.value === 'ALL') return newsList
  return newsList.filter((item) => item.category === selectedCategory.value)
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
    <!-- ページヘッダ -->
    <header class="border-b pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5" style="border-color: var(--line-subtle);">
      <div class="space-y-2">
        <p class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">02 / NEWS</p>
        <h1 class="text-2xl sm:text-4xl font-normal tracking-tight text-[var(--fg-primary)]">
          News &amp; Information
        </h1>
      </div>

      <!-- カテゴリフィルタ -->
      <div class="flex flex-wrap gap-1.5 font-mono text-[11px]" role="tablist" aria-label="ニュースカテゴリ">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          role="tab"
          :aria-selected="selectedCategory === cat ? 'true' : 'false'"
          class="px-3 py-1.5 border tracking-[0.16em] transition-colors"
          :class="selectedCategory === cat
            ? 'bg-[#0F1722] text-[#F3F2EE] border-[#0F1722]'
            : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'"
          :style="selectedCategory === cat ? undefined : { borderColor: 'var(--line-subtle)' }"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </header>

    <!-- ヘアライン行リスト -->
    <ul class="divide-y border-b" style="border-color: var(--line-subtle);">
      <li
        v-for="item in filteredNews"
        :key="item.id"
        class="border-[var(--line-subtle)]"
      >
        <router-link
          :to="`/news/${item.id}`"
          class="group block py-6 space-y-2 hover:opacity-85 transition-opacity"
        >
          <div class="flex items-center gap-3 font-mono text-[11px]">
            <time class="text-[var(--fg-muted)]">{{ item.date }}</time>
            <span
              class="px-2 py-0.5 text-[10px] tracking-[0.16em] border text-[var(--fg-secondary)]"
              style="border-color: var(--line-subtle);"
            >
              {{ item.category }}
            </span>
          </div>

          <div class="grid sm:grid-cols-[1fr_auto] gap-3 items-baseline">
            <h2 class="text-base sm:text-lg font-medium leading-relaxed text-[var(--fg-primary)]">
              {{ item.title }}
            </h2>
            <span class="font-mono text-xs text-[var(--fg-muted)] group-hover:translate-x-1 transition-transform">
              READ →
            </span>
          </div>

          <p v-if="item.summary" class="text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)] max-w-3xl">
            {{ item.summary }}
          </p>
        </router-link>
      </li>
    </ul>
  </div>
</template>
