<script setup>
import { ref } from 'vue'
import { groupProfile, members } from '../data/members'
import MemberCard from '../components/MemberCard.vue'

const photoModes = [
  { key: 'portrait', label: 'ARTIST' },
  { key: 'stage', label: 'LIVE' },
  { key: 'offshot', label: 'OFF-SHOT' },
]
const selectedMode = ref('portrait')

function getPhoto(member) {
  return member.photos.find((p) => p.key === selectedMode.value) || member.photos[0]
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
    <!-- グループ概要ヘッダ（集合KV + 3行プロフィール + 運営/レーベル） -->
    <header class="border-b pb-8 space-y-6" style="border-color: var(--line-subtle);">
      <div class="space-y-2">
        <p class="font-mono text-[11px] tracking-[0.22em] text-[var(--fg-muted)]">04 / PROFILE</p>
        <h1 class="text-2xl sm:text-4xl font-normal tracking-tight text-[var(--fg-primary)]">
          Group &amp; Members
        </h1>
      </div>

      <div class="grid md:grid-cols-[1.1fr_1fr] gap-6 md:gap-10 items-center">
        <div class="aspect-[16/9] overflow-hidden border bg-[#D8DFE7]" style="border-color: var(--line-subtle);">
          <img
            :src="groupProfile.heroKv"
            :width="groupProfile.heroWidth"
            :height="groupProfile.heroHeight"
            alt="aquratum 集合キービジュアル"
            class="protected-photo w-full h-full object-cover object-[center_22%]"
          />
        </div>

        <div class="space-y-4">
          <div class="space-y-1.5 text-sm leading-[1.85] text-[var(--fg-primary)]">
            <p
              v-for="(line, idx) in groupProfile.bioLines"
              :key="idx"
              :class="idx === 2 ? 'font-mono text-xs tracking-[0.12em] text-[var(--fg-muted)] pt-1' : ''"
            >
              {{ line }}
            </p>
          </div>

          <dl class="pt-3 border-t grid grid-cols-2 gap-4 font-mono text-[11px]" style="border-color: var(--line-subtle);">
            <div>
              <dt class="text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">MANAGEMENT</dt>
              <dd class="mt-0.5 text-[var(--fg-primary)]">{{ groupProfile.agency }}</dd>
            </div>
            <div>
              <dt class="text-[10px] tracking-[0.16em] text-[var(--fg-muted)]">LABEL</dt>
              <dd class="mt-0.5 text-[var(--fg-primary)]">{{ groupProfile.label }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </header>

    <!-- 写真モード一括切替バー -->
    <div class="flex flex-wrap items-center justify-between gap-4">
      <p class="font-mono text-[11px] tracking-[0.18em] text-[var(--fg-muted)]">
        MEMBERS (05) — クリックで個別プロフィール / NOTE・5 TRACKSへ
      </p>

      <div class="flex gap-1.5 font-mono text-[11px]" role="tablist" aria-label="表示写真モード">
        <button
          v-for="mode in photoModes"
          :key="mode.key"
          type="button"
          role="tab"
          :aria-selected="selectedMode === mode.key ? 'true' : 'false'"
          class="px-3 py-1.5 border tracking-[0.16em] transition-colors"
          :class="selectedMode === mode.key
            ? 'bg-[#0F1722] text-[#F3F2EE] border-[#0F1722]'
            : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'"
          :style="selectedMode === mode.key ? undefined : { borderColor: 'var(--line-subtle)' }"
          @click="selectedMode = mode.key"
        >
          {{ mode.label }}
        </button>
      </div>
    </div>

    <!-- メンバー5名グリッド（上段2＋見出しではなく、PC 3+2 リズム配置） -->
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
      <MemberCard
        v-for="m in members"
        :key="m.id"
        :member="m"
        source="profile"
        :photo-src="getPhoto(m).src"
        :photo-width="getPhoto(m).width"
        :photo-height="getPhoto(m).height"
        :photo-tag="getPhoto(m).credit"
      />
    </div>
  </div>
</template>
