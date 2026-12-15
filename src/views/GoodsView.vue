<script setup>
import { goodsMeta, goodsList } from '../data/goods'
</script>

<template>
  <div class="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
    <header class="border-b pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5" style="border-color: var(--line-subtle);">
      <div class="space-y-2">
        <p class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">06 / GOODS</p>
        <h1 class="text-2xl sm:text-4xl font-normal tracking-tight text-[var(--fg-primary)]">
          Official Goods
        </h1>
        <p class="text-xs sm:text-sm text-[var(--fg-secondary)]">
          {{ goodsMeta.paymentNote }}
        </p>
      </div>

      <a
        :href="goodsMeta.storeUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center justify-center font-mono text-xs tracking-[0.14em] px-4 py-2.5 bg-[#0F1722] text-[#F3F2EE] hover:bg-[#2B3E50] transition-colors shrink-0"
      >
        ONLINE STORE (BASE) ↗
      </a>
    </header>

    <!-- 高密度エディトリアル行リスト（カード囲い無し） -->
    <ul class="divide-y border-b" style="border-color: var(--line-subtle);">
      <li
        v-for="item in goodsList"
        :key="item.id"
        class="py-5 grid sm:grid-cols-[120px_1fr_140px] gap-3 sm:gap-6 items-baseline border-[var(--line-subtle)]"
        :class="item.soldOut ? 'opacity-60' : ''"
      >
        <div class="flex sm:flex-col items-center sm:items-start justify-between gap-1 font-mono text-[11px]">
          <span class="text-[var(--fg-muted)]">{{ item.code }}</span>
          <span class="text-[10px] tracking-[0.14em] text-[var(--fg-muted)]">{{ item.category }}</span>
        </div>

        <div class="space-y-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 class="text-base font-medium text-[var(--fg-primary)]">
              {{ item.name }}
            </h2>
            <span
              v-if="item.soldOut"
              class="font-mono text-[10px] tracking-[0.16em] px-2 py-0.5 bg-[#3B4652] text-[#F3F2EE]"
            >
              SOLD OUT
            </span>
          </div>
          <p class="text-xs leading-relaxed text-[var(--fg-secondary)]">
            {{ item.spec }}
          </p>
          <p class="font-mono text-[11px] text-[var(--fg-muted)]">
            SIZE / SPEC: {{ item.size }}
          </p>
        </div>

        <div class="sm:text-right font-mono">
          <span class="text-base sm:text-lg font-normal text-[var(--fg-primary)]">{{ item.price }}</span>
          <span class="block text-[10px] text-[var(--fg-muted)] mt-0.5">
            {{ item.soldOut ? '販売終了' : '会場物販 / 通販' }}
          </span>
        </div>
      </li>
    </ul>

    <div class="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--fg-secondary)]">
      <p>チェキ撮影券（サインなし ¥1,000 / サインあり ¥2,000）および特典会レギュレーションの詳細はRULEページをご確認ください。</p>
      <router-link to="/rule" class="font-mono text-[11px] text-[var(--fg-primary)] underline underline-offset-4">
        VIEW RULE →
      </router-link>
    </div>
  </div>
</template>
