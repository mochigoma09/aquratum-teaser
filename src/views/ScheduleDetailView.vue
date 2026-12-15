<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { scheduleList } from '../data/schedule'
import { downloadIcsEvent } from '../utils/ics'
import FlyerPreviewModal from '../components/FlyerPreviewModal.vue'

const route = useRoute()
const event = computed(() => scheduleList.find((item) => item.id === route.params.id))

const flyerOpen = ref(false)
const copied = ref(false)

async function copyAddress() {
  if (!event.value) return
  const text = `${event.value.venue.name} ${event.value.venue.address}`
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
    <div class="mb-8">
      <router-link
        to="/schedule"
        class="font-mono text-[11px] tracking-[0.18em] text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
      >
        ← BACK TO SCHEDULE
      </router-link>
    </div>

    <article v-if="event" class="space-y-10">
      <!-- ヘッダ -->
      <header class="border-b pb-6 space-y-4" style="border-color: var(--line-subtle);">
        <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.16em]">
          <span class="px-2 py-0.5 border text-[var(--fg-secondary)]" style="border-color: var(--line-subtle);">
            {{ event.typeLabel }}
          </span>
          <span class="text-[var(--fg-muted)]">{{ event.tierLabel }}</span>
        </div>

        <div class="space-y-2">
          <p class="font-mono text-2xl sm:text-3xl font-light text-[var(--fg-primary)]">
            {{ event.date }} <span class="text-sm text-[var(--fg-muted)]">{{ event.weekday }}</span>
          </p>
          <h1 class="text-xl sm:text-3xl font-medium leading-snug text-[var(--fg-primary)]">
            {{ event.title }}
          </h1>
          <p class="text-sm sm:text-base text-[var(--fg-secondary)]">
            @ {{ event.venue.name }}（{{ event.venue.area }}）
          </p>
        </div>

        <!-- 主要アクション -->
        <div class="flex flex-wrap gap-2.5 pt-2 font-mono text-xs">
          <a
            v-if="event.ticket.url"
            :href="event.ticket.url"
            target="_blank"
            rel="noopener noreferrer"
            class="px-5 py-2.5 bg-[#0F1722] text-[#F3F2EE] font-medium tracking-[0.14em] hover:bg-[#2B3E50] transition-colors"
          >
            RESERVE — {{ event.ticket.vendor }} ↗
          </a>
          <button
            type="button"
            class="px-4 py-2.5 border text-[var(--fg-primary)] hover:bg-[#3B4652] hover:text-[#F3F2EE] transition-colors tracking-[0.14em]"
            style="border-color: var(--line-subtle);"
            @click="flyerOpen = true"
          >
            FLYER / TIMETABLE
          </button>
          <button
            type="button"
            class="px-4 py-2.5 border text-[var(--fg-primary)] hover:bg-[#3B4652] hover:text-[#F3F2EE] transition-colors tracking-[0.14em]"
            style="border-color: var(--line-subtle);"
            @click="downloadIcsEvent(event)"
          >
            + ADD .ICS
          </button>
        </div>
      </header>

      <!-- 基本仕様・会場・タイムテーブル -->
      <div class="grid md:grid-cols-2 gap-8">
        <section class="space-y-4">
          <h2 class="font-mono text-xs tracking-[0.2em] text-[var(--fg-muted)] border-b pb-2" style="border-color: var(--line-subtle);">
            EVENT DETAILS
          </h2>
          <dl class="space-y-3 text-sm text-[var(--fg-secondary)]">
            <div>
              <dt class="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">OPEN / START</dt>
              <dd class="font-mono mt-0.5 text-[var(--fg-primary)]">{{ event.open }} / {{ event.start }}</dd>
            </div>
            <div>
              <dt class="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">STAGE TIME</dt>
              <dd class="mt-0.5 text-[var(--fg-primary)]">{{ event.appearance }}</dd>
            </div>
            <div>
              <dt class="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">MERCH / TOKUTENKAI</dt>
              <dd class="mt-0.5">{{ event.merch.type }}：{{ event.merch.time }}</dd>
            </div>
            <div>
              <dt class="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">TICKET &amp; DRINK</dt>
              <dd class="mt-0.5">
                前売 {{ event.price.adv }} / 当日 {{ event.price.door }}
                <span class="block text-xs text-[var(--fg-muted)] mt-0.5">{{ event.price.drink }}</span>
              </dd>
            </div>
            <div v-if="event.bonus">
              <dt class="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">BONUS</dt>
              <dd class="mt-0.5 text-[var(--fg-primary)]">{{ event.bonus }}</dd>
            </div>
            <div v-if="event.ticket.note">
              <dt class="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">TICKET NOTE</dt>
              <dd class="mt-0.5 text-xs">{{ event.ticket.note }}</dd>
            </div>
          </dl>
        </section>

        <!-- タイムテーブル＆出演者 -->
        <section class="space-y-4">
          <h2 class="font-mono text-xs tracking-[0.2em] text-[var(--fg-muted)] border-b pb-2" style="border-color: var(--line-subtle);">
            TIMETABLE &amp; ACT
          </h2>

          <div v-if="event.timetable && event.timetable.length" class="divide-y border-b" style="border-color: var(--line-subtle);">
            <div
              v-for="(slot, idx) in event.timetable"
              :key="idx"
              class="py-2.5 grid grid-cols-[118px_1fr] gap-3 text-xs border-[var(--line-subtle)]"
              :class="slot.isSelf ? 'bg-[#2B3E50] text-[#F3F2EE] px-3 -mx-3 font-medium' : 'text-[var(--fg-secondary)]'"
            >
              <span class="font-mono">{{ slot.time }}</span>
              <span>{{ slot.label }}</span>
            </div>
          </div>
          <p v-else class="font-mono text-xs text-[var(--fg-muted)] py-4 border-b" style="border-color: var(--line-subtle);">
            TIMETABLE TO BE ANNOUNCED
          </p>

          <div class="pt-1">
            <p class="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)] mb-1">LINEUP</p>
            <p class="text-xs sm:text-sm leading-relaxed text-[var(--fg-primary)]">
              {{ event.acts.join(' / ') }}
            </p>
          </div>
        </section>
      </div>

      <!-- 会場アクセス＆終電ノート -->
      <section class="border p-5 sm:p-6 space-y-4" style="border-color: var(--line-subtle); background-color: var(--surface-panel);">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b pb-3" style="border-color: var(--line-subtle);">
          <div>
            <p class="font-mono text-[10px] tracking-[0.2em] text-[var(--fg-muted)]">VENUE &amp; ACCESS NOTE</p>
            <h2 class="text-base font-medium text-[var(--fg-primary)] mt-1">
              {{ event.venue.name }}
            </h2>
            <p class="text-xs text-[var(--fg-secondary)] mt-0.5">{{ event.venue.address }}</p>
          </div>

          <div class="flex gap-2 font-mono text-[11px]">
            <button
              type="button"
              class="px-3 py-1.5 border text-[var(--fg-primary)] hover:bg-[#3B4652] hover:text-[#F3F2EE] transition-colors"
              style="border-color: var(--line-subtle);"
              @click="copyAddress"
            >
              {{ copied ? 'COPIED' : 'COPY ADDRESS' }}
            </button>
            <a
              v-if="event.venue.mapUrl"
              :href="event.venue.mapUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1.5 border text-[var(--fg-primary)] hover:bg-[#3B4652] hover:text-[#F3F2EE] transition-colors"
              style="border-color: var(--line-subtle);"
            >
              GOOGLE MAPS ↗
            </a>
          </div>
        </div>

        <div class="border-l-2 border-[#3B4652] pl-3.5 py-0.5 space-y-1">
          <p class="font-mono text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">ACCESS NOTE（終電・動線）</p>
          <p class="text-xs sm:text-sm leading-relaxed text-[var(--fg-primary)]">
            {{ event.accessNote }}
          </p>
        </div>

        <div class="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)]">
          <span>ご来場前に観覧マナー・特典会規約をご確認ください。</span>
          <router-link to="/rule" class="font-mono text-[11px] text-[var(--fg-primary)] underline underline-offset-4">
            VIEW RULE (観覧・特典会規約) →
          </router-link>
        </div>
      </section>
    </article>

    <div v-else class="py-16 border-y text-center space-y-4" style="border-color: var(--line-subtle);">
      <p class="font-mono text-xs tracking-[0.16em] text-[var(--fg-muted)]">404 / EVENT NOT FOUND</p>
      <p class="text-sm text-[var(--fg-secondary)]">指定された公演情報が見つかりませんでした。</p>
      <router-link
        to="/schedule"
        class="inline-block font-mono text-xs tracking-[0.16em] px-4 py-2 border"
        style="border-color: var(--line-subtle);"
      >
        SCHEDULE一覧へ戻る
      </router-link>
    </div>

    <FlyerPreviewModal :event="flyerOpen ? event : null" @close="flyerOpen = false" />
  </div>
</template>
