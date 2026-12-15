<script setup>
import { ref, computed } from 'vue'
import { discographyList } from '../data/discography'

const selectedId = ref(discographyList[0].id)
const sleeveOpen = ref(true)

const selected = computed(() => discographyList.find((d) => d.id === selectedId.value) || discographyList[0])

function selectRelease(id) {
  if (selectedId.value === id) {
    sleeveOpen.value = !sleeveOpen.value
  } else {
    selectedId.value = id
    sleeveOpen.value = true
  }
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
    <header class="border-b pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4" style="border-color: var(--line-subtle);">
      <div class="space-y-2">
        <p class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">05 / DISCOGRAPHY</p>
        <h1 class="text-2xl sm:text-4xl font-normal tracking-tight text-[var(--fg-primary)]">
          Discography
        </h1>
      </div>
      <p class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)]">
        LABEL: DEEPWATER TAPES (AQR-001 – AQR-003)
      </p>
    </header>

    <div class="grid lg:grid-cols-[320px_1fr] gap-10 items-start">
      <!-- 左：作品セレクタ（全3作） -->
      <div class="space-y-3">
        <p class="font-mono text-[10px] tracking-[0.2em] text-[var(--fg-muted)]">
          SELECT RELEASE（ジャケット選択でスリーブ展開）
        </p>

        <div class="divide-y border-y" style="border-color: var(--line-subtle);">
          <button
            v-for="item in discographyList"
            :key="item.id"
            type="button"
            class="w-full text-left py-3.5 px-3 flex items-center gap-4 transition-colors border-[var(--line-subtle)]"
            :class="selected.id === item.id
              ? 'bg-[#0F1722] text-[#F3F2EE]'
              : 'hover:opacity-85 text-[var(--fg-primary)]'"
            @click="selectRelease(item.id)"
          >
            <img
              :src="item.cover"
              width="800"
              height="800"
              :alt="item.title"
              class="w-16 h-16 object-cover border border-slate-500/30 shrink-0"
            />
            <div class="min-w-0 space-y-1">
              <div class="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] opacity-75">
                <span>{{ item.catalogNo }}</span>
                <span>/</span>
                <span>{{ item.releaseDate }}</span>
              </div>
              <p class="text-sm font-medium truncate">{{ item.title }}</p>
              <p class="font-mono text-[10px] opacity-75">{{ item.badge }}</p>
            </div>
          </button>
        </div>
      </div>

      <!-- 右：CDスリーブ横スライド展開＋詳細 -->
      <section
        v-if="selected"
        class="border p-6 sm:p-8 space-y-8"
        style="border-color: var(--line-subtle); background-color: var(--surface-panel);"
      >
        <div class="grid md:grid-cols-[auto_1fr] gap-8 items-center">
          <!-- 正方形ジャケット + 横スライドする盤面/インナースリーブモチーフ -->
          <div class="relative w-52 sm:w-60 mx-auto md:mx-0" :class="sleeveOpen ? 'pr-12 sm:pr-14' : ''">
            <!-- スライド展開するディスク盤面 -->
            <div
              class="absolute top-2 right-0 w-44 h-44 sm:w-48 sm:h-48 rounded-full border border-[#3B4652]/60 bg-[#0F1722] flex items-center justify-center transition-transform duration-500 ease-out"
              :style="{
                transform: sleeveOpen ? 'translateX(14%)' : 'translateX(-28%)',
              }"
              aria-hidden="true"
            >
              <div class="w-16 h-16 rounded-full border border-[#9FB3C2]/40 bg-[#2B3E50] flex items-center justify-center">
                <div class="w-4 h-4 rounded-full bg-[#F3F2EE]" />
              </div>
              <span class="absolute bottom-6 font-mono text-[8px] tracking-[0.22em] text-[#9FB3C2]/80">
                {{ selected.catalogNo }}
              </span>
            </div>

            <!-- フロントジャケット -->
            <button
              type="button"
              class="relative z-10 block w-48 h-48 sm:w-52 sm:h-52 border overflow-hidden bg-[#EAECEF] text-left"
              style="border-color: var(--line-subtle);"
              :aria-label="`${selected.title} スリーブ開閉`"
              @click="sleeveOpen = !sleeveOpen"
            >
              <img
                :src="selected.cover"
                width="800"
                height="800"
                :alt="`${selected.title} カバーアート`"
                class="w-full h-full object-cover"
              />
            </button>
          </div>

          <!-- メタ情報 -->
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.16em]">
              <span class="px-2 py-0.5 bg-[#0F1722] text-[#F3F2EE]">{{ selected.badge }}</span>
              <span
                v-for="fmt in selected.formats"
                :key="fmt"
                class="px-2 py-0.5 border text-[var(--fg-secondary)]"
                style="border-color: var(--line-subtle);"
              >
                {{ fmt }}
              </span>
              <span class="text-[var(--fg-muted)]">{{ selected.catalogNo }}</span>
            </div>

            <h2 class="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--fg-primary)]">
              {{ selected.title }}
            </h2>

            <div class="font-mono text-xs text-[var(--fg-secondary)] space-y-1">
              <p>{{ selected.releaseDate }} RELEASE / {{ selected.label }}</p>
              <p>{{ selected.priceLabel }}</p>
            </div>

            <p class="text-xs text-[var(--fg-muted)]">{{ selected.specNote }}</p>

            <div class="pt-2 flex flex-wrap gap-2.5 font-mono text-xs">
              <a
                :href="selected.linkCore"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2.5 bg-[#0F1722] text-[#F3F2EE] tracking-[0.14em] hover:bg-[#2B3E50] transition-colors"
              >
                STREAM / DOWNLOAD (LinkCore) ↗
              </a>
              <button
                type="button"
                class="px-3.5 py-2.5 border text-[var(--fg-primary)] tracking-[0.12em]"
                style="border-color: var(--line-subtle);"
                @click="sleeveOpen = !sleeveOpen"
              >
                {{ sleeveOpen ? 'CLOSE SLEEVE' : 'OPEN SLEEVE' }}
              </button>
            </div>
          </div>
        </div>

        <!-- 音源試聴プレイヤー（audioUrl存在時のみ描画） -->
        <div v-if="selected.audioUrl" class="pt-4 border-t" style="border-color: var(--line-subtle);">
          <p class="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-muted)] mb-2">PREVIEW AUDIO</p>
          <audio :src="selected.audioUrl" controls class="w-full" />
        </div>

        <!-- トラックリスト -->
        <div class="space-y-3">
          <h3 class="font-mono text-xs tracking-[0.2em] text-[var(--fg-muted)]">TRACKLIST</h3>
          <ol class="divide-y border-y" style="border-color: var(--line-subtle);">
            <li
              v-for="track in selected.tracks"
              :key="track.no"
              class="py-2.5 flex items-center justify-between gap-4 text-sm border-[var(--line-subtle)]"
            >
              <div class="flex items-baseline gap-3 min-w-0">
                <span class="font-mono text-xs text-[var(--fg-muted)]">{{ track.no }}</span>
                <span class="text-[var(--fg-primary)] truncate">{{ track.title }}</span>
                <span
                  v-if="track.isInst"
                  class="font-mono text-[9px] tracking-[0.14em] px-1.5 py-0.5 border text-[var(--fg-muted)] shrink-0"
                  style="border-color: var(--line-subtle);"
                >
                  INST
                </span>
              </div>
              <span class="font-mono text-xs text-[var(--fg-muted)] shrink-0">{{ track.duration }}</span>
            </li>
          </ol>
        </div>

        <!-- ライナーノーツ＆クレジット -->
        <div class="grid md:grid-cols-2 gap-6 pt-2 text-xs sm:text-sm leading-relaxed">
          <div class="space-y-1.5">
            <h3 class="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-muted)]">LINER NOTES</h3>
            <p class="text-[var(--fg-secondary)]">{{ selected.linerNotes }}</p>
          </div>
          <div class="space-y-1.5">
            <h3 class="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-muted)]">CREDITS</h3>
            <p class="font-mono text-[11px] leading-relaxed text-[var(--fg-muted)]">{{ selected.credits }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
