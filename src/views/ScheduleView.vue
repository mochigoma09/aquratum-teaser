<script setup>
import { ref, computed } from 'vue'
import { scheduleList } from '../data/schedule'
import { downloadIcsEvent } from '../utils/ics'
import FlyerPreviewModal from '../components/FlyerPreviewModal.vue'

const monthOptions = [
  { key: 'ALL', label: 'ALL' },
  { key: '2026.12', label: '2026.12' },
  { key: '2027.01', label: '2027.01' },
]
const selectedMonth = ref('ALL')
const flyerTarget = ref(null)

const groupedEvents = computed(() => {
  const list =
    selectedMonth.value === 'ALL'
      ? scheduleList
      : scheduleList.filter((item) => item.monthKey === selectedMonth.value)

  const map = new Map()
  for (const ev of list) {
    if (!map.has(ev.monthKey)) map.set(ev.monthKey, [])
    map.get(ev.monthKey).push(ev)
  }
  return Array.from(map.entries()).map(([monthKey, events]) => ({
    monthKey,
    label: formatMonthHeading(monthKey),
    events,
  }))
})

function formatMonthHeading(monthKey) {
  const [y, m] = monthKey.split('.')
  const d = new Date(Number(y), Number(m) - 1, 1)
  const en = d.toLocaleString('en-US', { month: 'long' }).toUpperCase()
  return `${monthKey} — ${en}`
}

function getStatusBadgeClass(event) {
  if (event.status === 'ON SALE') return 'bg-[#2B3E50] text-[#F3F2EE]'
  if (event.status === 'FREE') return 'bg-[#4A6B5D] text-[#F3F2EE]'
  return 'border text-[var(--fg-muted)]'
}
</script>

<template>
  <div class="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
    <header class="border-b pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-5" style="border-color: var(--line-subtle);">
      <div class="space-y-2">
        <p class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">03 / SCHEDULE</p>
        <h1 class="text-2xl sm:text-4xl font-normal tracking-tight text-[var(--fg-primary)]">
          Live Schedule
        </h1>
        <p class="text-xs sm:text-sm text-[var(--fg-secondary)]">
          多摩ホーム拠点（立川BABEL）〜都心ライブハウス・昭島リリースイベント公演情報
        </p>
      </div>

      <div class="flex flex-wrap gap-1.5 font-mono text-[11px]" role="tablist" aria-label="開催月フィルタ">
        <button
          v-for="opt in monthOptions"
          :key="opt.key"
          type="button"
          role="tab"
          :aria-selected="selectedMonth === opt.key ? 'true' : 'false'"
          class="px-3 py-1.5 border tracking-[0.16em] transition-colors"
          :class="selectedMonth === opt.key
            ? 'bg-[#0F1722] text-[#F3F2EE] border-[#0F1722]'
            : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'"
          :style="selectedMonth === opt.key ? undefined : { borderColor: 'var(--line-subtle)' }"
          @click="selectedMonth = opt.key"
        >
          {{ opt.label }}
        </button>
      </div>
    </header>

    <section v-for="group in groupedEvents" :key="group.monthKey" class="space-y-5">
      <h2 class="font-mono text-xs sm:text-sm tracking-[0.2em] text-[var(--fg-muted)] border-b pb-2.5" style="border-color: var(--line-subtle);">
        {{ group.label }}
      </h2>

      <div class="divide-y border-b" style="border-color: var(--line-subtle);">
        <article
          v-for="event in group.events"
          :key="event.id"
          class="py-6 sm:py-7 grid md:grid-cols-[150px_1fr_auto] gap-5 md:gap-7 items-start border-[var(--line-subtle)]"
        >
          <!-- 左：日付・曜日・種別 -->
          <div class="flex md:flex-col items-baseline md:items-start justify-between gap-2">
            <div>
              <p class="font-mono text-2xl sm:text-3xl font-light tracking-tight text-[var(--fg-primary)]">
                {{ event.date.slice(5) }}
                <span class="text-xs font-normal ml-1 text-[var(--fg-muted)]">{{ event.weekday }}</span>
              </p>
              <p class="font-mono text-[10px] tracking-[0.14em] text-[var(--fg-muted)] mt-1">
                {{ event.tierLabel }}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5 font-mono text-[10px] tracking-[0.14em] md:mt-2">
              <span class="px-2 py-0.5 border text-[var(--fg-secondary)]" style="border-color: var(--line-subtle);">
                {{ event.typeLabel }}
              </span>
              <span
                class="px-2 py-0.5"
                :class="getStatusBadgeClass(event)"
                :style="event.status === 'TBA' ? { borderColor: 'var(--line-subtle)' } : undefined"
              >
                {{ event.status }}
              </span>
            </div>
          </div>

          <!-- 中央：公演情報・出演・物販・料金・特典 -->
          <div class="space-y-2.5 min-w-0">
            <div>
              <h3 class="text-base sm:text-lg font-medium leading-snug text-[var(--fg-primary)]">
                <router-link :to="`/schedule/${event.id}`" class="hover:underline underline-offset-4">
                  {{ event.title }}
                </router-link>
              </h3>
              <p class="text-sm font-medium text-[var(--fg-secondary)] mt-1">
                @ {{ event.venue.name }}
                <span class="font-mono text-[11px] font-normal text-[var(--fg-muted)] ml-1.5">
                  ({{ event.venue.area }})
                </span>
              </p>
            </div>

            <dl class="space-y-1 text-xs text-[var(--fg-secondary)]">
              <div class="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
                <span>OPEN {{ event.open }} / START {{ event.start }}</span>
                <span>出演 {{ event.appearance }}</span>
              </div>
              <div class="text-[12px]">
                <span class="font-mono text-[11px] text-[var(--fg-muted)] mr-1.5">物販</span>
                {{ event.merch.type }} {{ event.merch.time }}
              </div>
              <div class="text-[12px]">
                <span class="font-mono text-[11px] text-[var(--fg-muted)] mr-1.5">料金</span>
                {{ event.price.summary }}
              </div>
              <div v-if="event.bonus" class="text-[12px] text-[var(--fg-primary)]">
                <span class="font-mono text-[11px] text-[var(--fg-muted)] mr-1.5">特典</span>
                {{ event.bonus }}
              </div>
            </dl>
          </div>

          <!-- 右：予約CTA（最優先）＋ 詳細 / フライヤー / .ICS -->
          <div class="flex flex-row md:flex-col flex-wrap gap-2 font-mono text-[11px] md:w-44">
            <a
              v-if="event.ticket.url"
              :href="event.ticket.url"
              target="_blank"
              rel="noopener noreferrer"
              class="flex-1 md:flex-none text-center px-4 py-2.5 bg-[#0F1722] text-[#F3F2EE] font-medium tracking-[0.14em] hover:bg-[#2B3E50] transition-colors"
            >
              TICKET ({{ event.ticket.vendor }}) ↗
            </a>
            <span
              v-else
              class="flex-1 md:flex-none text-center px-3 py-2.5 border text-[var(--fg-muted)] tracking-[0.12em]"
              style="border-color: var(--line-subtle);"
            >
              {{ event.ticket.vendor }}
            </span>

            <div class="grid grid-cols-3 md:grid-cols-2 gap-1.5 w-full">
              <router-link
                :to="`/schedule/${event.id}`"
                class="md:col-span-2 text-center px-2.5 py-2 border text-[var(--fg-primary)] hover:bg-[#3B4652] hover:text-[#F3F2EE] transition-colors tracking-[0.12em]"
                style="border-color: var(--line-subtle);"
              >
                DETAIL →
              </router-link>
              <button
                type="button"
                class="px-2 py-1.5 border text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] transition-colors tracking-[0.1em]"
                style="border-color: var(--line-subtle);"
                @click="flyerTarget = event"
              >
                FLYER
              </button>
              <button
                type="button"
                class="px-2 py-1.5 border text-[var(--fg-secondary)] hover:text-[var(--fg-primary)] transition-colors tracking-[0.1em]"
                style="border-color: var(--line-subtle);"
                @click="downloadIcsEvent(event)"
              >
                +.ICS
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>

    <FlyerPreviewModal :event="flyerTarget" @close="flyerTarget = null" />
  </div>
</template>
