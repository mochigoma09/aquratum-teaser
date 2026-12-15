<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { newsList } from '../data/news'

const route = useRoute()
const item = computed(() => newsList.find((n) => n.id === route.params.id))
</script>

<template>
  <div class="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
    <div class="mb-8">
      <router-link
        to="/news"
        class="font-mono text-[11px] tracking-[0.18em] text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
      >
        ← BACK TO NEWS
      </router-link>
    </div>

    <article v-if="item" class="space-y-8">
      <header class="space-y-4 border-b pb-6" style="border-color: var(--line-subtle);">
        <div class="flex items-center gap-3 font-mono text-xs">
          <time class="text-[var(--fg-muted)]">{{ item.date }}</time>
          <span
            class="px-2 py-0.5 text-[10px] tracking-[0.16em] border text-[var(--fg-secondary)]"
            style="border-color: var(--line-subtle);"
          >
            {{ item.category }}
          </span>
        </div>
        <h1 class="text-xl sm:text-2xl font-medium leading-relaxed text-[var(--fg-primary)]">
          {{ item.title }}
        </h1>
      </header>

      <div class="space-y-5 text-sm sm:text-[15px] leading-[1.9] text-[var(--fg-secondary)]">
        <p v-for="(paragraph, idx) in item.body" :key="idx">
          {{ paragraph }}
        </p>
      </div>

      <div
        v-if="item.relatedLink"
        class="pt-6 border-t flex flex-wrap items-center justify-between gap-4"
        style="border-color: var(--line-subtle);"
      >
        <span class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)]">RELATED PAGE</span>
        <router-link
          :to="item.relatedLink.to"
          class="font-mono text-xs tracking-[0.14em] px-4 py-2.5 bg-[#0F1722] text-[#F3F2EE] hover:bg-[#2B3E50] transition-colors"
        >
          {{ item.relatedLink.label }} →
        </router-link>
      </div>
    </article>

    <div v-else class="py-16 border-y text-center space-y-4" style="border-color: var(--line-subtle);">
      <p class="font-mono text-xs tracking-[0.16em] text-[var(--fg-muted)]">404 / ARTICLE NOT FOUND</p>
      <p class="text-sm text-[var(--fg-secondary)]">指定されたニュース記事が見つかりませんでした。</p>
      <router-link
        to="/news"
        class="inline-block font-mono text-xs tracking-[0.16em] px-4 py-2 border"
        style="border-color: var(--line-subtle);"
      >
        NEWS一覧へ戻る
      </router-link>
    </div>
  </div>
</template>
