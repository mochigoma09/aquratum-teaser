<script setup>
import { ruleGroups } from '../data/rule'
</script>

<template>
  <div class="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10">
    <header class="border-b pb-6 space-y-2" style="border-color: var(--line-subtle);">
      <p class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">07 / RULE</p>
      <h1 class="text-2xl sm:text-4xl font-normal tracking-tight text-[var(--fg-primary)]">
        For Audience &amp; Regulation
      </h1>
      <p class="text-xs sm:text-sm text-[var(--fg-secondary)]">
        ライブ観覧マナー・特典会レギュレーション・お手紙／差し入れ規定（各項目をタップして開閉できます）
      </p>
    </header>

    <!-- HTMLネイティブ details / summary アコーディオン -->
    <div class="divide-y border-y" style="border-color: var(--line-subtle);">
      <details
        v-for="group in ruleGroups"
        :key="group.id"
        :open="group.defaultOpen"
        class="group py-6 border-[var(--line-subtle)]"
      >
        <summary class="cursor-pointer list-none flex items-baseline justify-between gap-4">
          <div class="space-y-1">
            <p class="font-mono text-[10px] tracking-[0.2em] text-[var(--fg-muted)]">
              {{ group.no }} / {{ group.subtitle }}
            </p>
            <h2 class="text-lg sm:text-xl font-medium text-[var(--fg-primary)]">
              {{ group.title }}
            </h2>
          </div>
          <span class="font-mono text-xs tracking-[0.16em] text-[var(--fg-muted)] shrink-0">
            <span class="group-open:hidden">OPEN +</span>
            <span class="hidden group-open:inline">CLOSE −</span>
          </span>
        </summary>

        <div class="mt-6 space-y-6">
          <section v-for="(sec, idx) in group.sections" :key="idx" class="space-y-2.5">
            <h3 class="text-sm font-medium text-[var(--fg-primary)] border-l-2 border-[#3B4652] pl-3">
              {{ sec.heading }}
            </h3>
            <ul class="space-y-2 pl-4 text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)] list-disc marker:text-[var(--fg-muted)]">
              <li v-for="(pt, pIdx) in sec.points" :key="pIdx">
                {{ pt }}
              </li>
            </ul>
          </section>
        </div>
      </details>
    </div>
  </div>
</template>
