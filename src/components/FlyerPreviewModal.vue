<template>
  <Teleport to="body">
    <div
      v-if="event"
      class="fixed inset-0 z-50 bg-[#0F1722]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="告知フライヤー・タイムテーブルプレビュー"
      @click.self="$emit('close')"
    >
      <div class="w-full max-w-md my-auto space-y-2.5">
        <!-- タブ切替バー -->
        <div class="flex items-center justify-between font-mono text-[11px] text-[#F3F2EE]">
          <div class="flex gap-1.5">
            <button
              type="button"
              class="px-3 py-1 border tracking-[0.14em] transition-colors"
              :class="activeTab === 'flyer'
                ? 'bg-[#F3F2EE] text-[#0F1722] border-[#F3F2EE]'
                : 'border-slate-600 text-slate-300 hover:border-slate-400'"
              @click="activeTab = 'flyer'"
            >
              01 FLYER
            </button>
            <button
              type="button"
              class="px-3 py-1 border tracking-[0.14em] transition-colors"
              :class="activeTab === 'tt'
                ? 'bg-[#F3F2EE] text-[#0F1722] border-[#F3F2EE]'
                : 'border-slate-600 text-slate-300 hover:border-slate-400'"
              @click="activeTab = 'tt'"
            >
              02 TIMETABLE
            </button>
          </div>
          <button
            type="button"
            class="tracking-[0.18em] text-slate-300 hover:text-white px-2 py-1"
            @click="$emit('close')"
          >
            CLOSE ×
          </button>
        </div>

        <!-- 01: CSS Grid 組版縦長フライヤー（4:5 アスペクト・X告知画像風） -->
        <div
          v-if="activeTab === 'flyer'"
          class="bg-[#F3F2EE] text-[#0F1722] aspect-[4/5] p-6 sm:p-7 border border-[#3B4652]/50 grid grid-rows-[auto_1fr_auto_auto] gap-4"
        >
          <div class="flex items-start justify-between border-b border-[#0F1722] pb-3.5">
            <div>
              <p class="font-mono text-[9px] tracking-[0.22em] text-[#475569]">
                {{ event.tierLabel }} / {{ event.typeLabel }}
              </p>
              <p class="font-mono text-4xl sm:text-[42px] font-light tracking-tight leading-none mt-1.5">
                {{ event.date.slice(5) }}
                <span class="text-sm font-normal ml-1 align-top">{{ event.weekday }}</span>
              </p>
            </div>
            <div class="text-right font-mono text-[10px] leading-relaxed text-[#334155]">
              <div>OPEN {{ event.open }}</div>
              <div>START {{ event.start }}</div>
            </div>
          </div>

          <div class="flex flex-col justify-center space-y-2.5">
            <p class="font-mono text-[9px] tracking-[0.22em] text-[#475569] uppercase">
              {{ event.subtitle }}
            </p>
            <h3 class="text-lg sm:text-xl font-medium tracking-tight leading-snug">
              {{ event.title }}
            </h3>
            <p class="text-xs font-medium text-[#1E293B]">
              @ {{ event.venue.name }}
            </p>
          </div>

          <div class="border-y border-[#3B4652]/30 py-3">
            <p class="font-mono text-[9px] tracking-[0.2em] text-[#475569] mb-1">LINEUP / ACT</p>
            <p class="text-xs sm:text-sm font-medium tracking-wide leading-relaxed">
              {{ event.acts.join('  /  ') }}
            </p>
          </div>

          <div class="space-y-1.5 text-[11px]">
            <p class="font-mono text-[#0F1722]">{{ event.price.summary }}</p>
            <p v-if="event.bonus" class="text-[10px] text-[#334155]">特典：{{ event.bonus }}</p>
            <div class="flex items-center justify-between pt-2 border-t border-[#3B4652]/25 font-mono text-[10px] text-[#475569]">
              <span>TICKET: {{ event.ticket.vendor }}</span>
              <span class="tracking-[0.24em] text-[#0F1722] font-normal">aquratum</span>
            </div>
          </div>
        </div>

        <!-- 02: タイムテーブル組版 -->
        <div
          v-else
          class="bg-[#0F1722] text-[#F3F2EE] aspect-[4/5] p-6 sm:p-7 border border-slate-700 flex flex-col justify-between"
        >
          <div class="border-b border-slate-700 pb-3.5 flex items-baseline justify-between">
            <div>
              <p class="font-mono text-[9px] tracking-[0.22em] text-[#9FB3C2]">TIME TABLE</p>
              <p class="font-mono text-xl font-light mt-1">{{ event.date }} ({{ event.weekday }})</p>
              <p class="text-xs text-slate-300 mt-0.5">{{ event.venue.name }}</p>
            </div>
            <span class="font-mono text-[10px] text-slate-400">OPEN {{ event.open }}</span>
          </div>

          <div class="my-auto py-3 space-y-2">
            <template v-if="event.timetable && event.timetable.length">
              <div
                v-for="(slot, idx) in event.timetable"
                :key="idx"
                class="grid grid-cols-[108px_1fr] items-baseline gap-3 py-1.5 border-b border-slate-800 text-xs"
                :class="slot.isSelf ? 'text-white font-medium bg-[#3B4652]/35 px-2 -mx-2' : 'text-slate-300'"
              >
                <span class="font-mono text-[11px]">{{ slot.time }}</span>
                <span>{{ slot.label }}</span>
              </div>
            </template>
            <p v-else class="font-mono text-xs text-slate-400 py-8 text-center">
              TIMETABLE TO BE ANNOUNCED
            </p>
          </div>

          <div class="pt-3 border-t border-slate-700 space-y-1 font-mono text-[10px] text-slate-300">
            <div>STAGE: {{ event.appearance }}</div>
            <div>MERCH: {{ event.merch.type }} {{ event.merch.time }}</div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  event: { type: Object, default: null },
})
defineEmits(['close'])

const activeTab = ref('flyer')
watch(
  () => props.event,
  () => {
    activeTab.value = 'flyer'
  }
)
</script>
