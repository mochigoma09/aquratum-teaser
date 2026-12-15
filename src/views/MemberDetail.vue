<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { members } from '../data/members'

const route = useRoute()
const router = useRouter()

const currentIndex = computed(() => members.findIndex((m) => m.id === route.params.id))
const member = computed(() => (currentIndex.value >= 0 ? members[currentIndex.value] : null))

const activePhotoKey = ref('portrait')
const activePhoto = computed(() => {
  if (!member.value) return null
  return member.value.photos.find((p) => p.key === activePhotoKey.value) || member.value.photos[0]
})

const prevMember = computed(() => {
  if (currentIndex.value < 0) return null
  return members[(currentIndex.value - 1 + members.length) % members.length]
})
const nextMember = computed(() => {
  if (currentIndex.value < 0) return null
  return members[(currentIndex.value + 1) % members.length]
})

const backTarget = computed(() => {
  const from = route.query.from
  if (from === 'profile' || from === 'members') {
    return { path: '/profile', label: '← BACK TO PROFILE' }
  }
  if (from === 'home') {
    return { path: '/', label: '← BACK TO HOME' }
  }
  return { path: '/profile', label: '← BACK TO PROFILE' }
})

function goToMember(targetId) {
  router.push({
    path: `/profile/${targetId}`,
    query: route.query.from ? { from: route.query.from } : undefined,
  })
}

function onKeydown(e) {
  if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
  if (e.key === 'ArrowLeft' && prevMember.value) {
    goToMember(prevMember.value.id)
  } else if (e.key === 'ArrowRight' && nextMember.value) {
    goToMember(nextMember.value.id)
  }
}

watch(
  () => route.params.id,
  () => {
    activePhotoKey.value = 'portrait'
  }
)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
    <!-- 上部ナビゲーション -->
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4 border-b pb-4" style="border-color: var(--line-subtle);">
      <router-link
        :to="backTarget.path"
        class="font-mono text-[11px] tracking-[0.18em] text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
      >
        {{ backTarget.label }}
      </router-link>

      <div v-if="prevMember && nextMember" class="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em]">
        <button
          type="button"
          class="px-2.5 py-1 border text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
          style="border-color: var(--line-subtle);"
          @click="goToMember(prevMember.id)"
        >
          ← {{ prevMember.no }} {{ prevMember.nameJa }}
        </button>
        <button
          type="button"
          class="px-2.5 py-1 border text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
          style="border-color: var(--line-subtle);"
          @click="goToMember(nextMember.id)"
        >
          {{ nextMember.no }} {{ nextMember.nameJa }} →
        </button>
      </div>
    </div>

    <div v-if="member" class="grid md:grid-cols-[minmax(0,400px)_1fr] gap-8 lg:gap-12 items-start">
      <!-- 左：縦写真ビューア（ARTIST / LIVE / OFF-SHOT） -->
      <div class="space-y-3">
        <div class="relative aspect-[3/4] overflow-hidden border bg-[#D8DFE7]" style="border-color: var(--line-subtle);">
          <div
            class="absolute top-0 inset-x-0 h-[3px] z-10"
            :style="{ backgroundColor: member.color.hex }"
            aria-hidden="true"
          />
          <img
            v-if="activePhoto"
            :src="activePhoto.src"
            :width="activePhoto.width"
            :height="activePhoto.height"
            :alt="`${member.nameJa} — ${activePhoto.label}`"
            class="protected-photo w-full h-full object-cover object-top"
          />
          <p
            v-if="activePhoto"
            class="absolute bottom-2.5 left-2.5 px-2.5 py-1 bg-[#0F1722]/80 text-[#F3F2EE] font-mono text-[10px] tracking-[0.14em]"
          >
            {{ activePhoto.credit }}
          </p>
        </div>

        <div class="grid grid-cols-3 gap-1.5 font-mono text-[11px]" role="tablist" aria-label="写真バリエーション">
          <button
            v-for="p in member.photos"
            :key="p.key"
            type="button"
            role="tab"
            :aria-selected="activePhotoKey === p.key ? 'true' : 'false'"
            class="py-2 border tracking-[0.16em] transition-colors"
            :class="activePhotoKey === p.key
              ? 'bg-[#0F1722] text-[#F3F2EE] border-[#0F1722]'
              : 'text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]'"
            :style="activePhotoKey === p.key ? undefined : { borderColor: 'var(--line-subtle)' }"
            @click="activePhotoKey = p.key"
          >
            {{ p.label }}
          </button>
        </div>
      </div>

      <!-- 右：引き算プロフィール表 + NOTE / 5 TRACKS -->
      <div class="space-y-8">
        <header class="border-b pb-5 space-y-2" style="border-color: var(--line-subtle);">
          <div class="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[var(--fg-muted)]">
            <span>MEMBER {{ member.no }}</span>
            <span class="inline-flex items-center gap-1.5">
              <span
                class="w-3 h-3 border border-[#3B4652]/40"
                :style="{ backgroundColor: member.color.hex }"
                aria-hidden="true"
              />
              <span>{{ member.color.name }} ({{ member.color.hex }})</span>
            </span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-medium tracking-wide text-[var(--fg-primary)]">
            {{ member.nameJa }}
          </h1>
          <p class="font-mono text-xs sm:text-sm tracking-[0.12em] text-[var(--fg-muted)]">
            {{ member.nameRomaji }}
          </p>
        </header>

        <!-- 公開データのみ（氏名・ローマ字・カラー・誕生日・出身地・身長・SNS） -->
        <dl class="divide-y border-b text-sm" style="border-color: var(--line-subtle);">
          <div class="py-3 grid grid-cols-[120px_1fr] gap-4 border-[var(--line-subtle)]">
            <dt class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)]">BIRTHDAY</dt>
            <dd class="font-mono text-[var(--fg-primary)]">{{ member.birthday }}</dd>
          </div>
          <div class="py-3 grid grid-cols-[120px_1fr] gap-4 border-[var(--line-subtle)]">
            <dt class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)]">BIRTHPLACE</dt>
            <dd class="text-[var(--fg-primary)]">{{ member.birthplace }}</dd>
          </div>
          <div class="py-3 grid grid-cols-[120px_1fr] gap-4 border-[var(--line-subtle)]">
            <dt class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)]">HEIGHT</dt>
            <dd class="font-mono text-[var(--fg-primary)]">{{ member.height }}</dd>
          </div>
          <div class="py-3 grid grid-cols-[120px_1fr] gap-4 border-[var(--line-subtle)]">
            <dt class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)]">SNS</dt>
            <dd class="flex flex-wrap gap-4 font-mono text-xs">
              <a
                :href="member.sns.xUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[var(--fg-primary)] underline underline-offset-4 hover:opacity-75"
              >
                X ({{ member.sns.x }}) ↗
              </a>
              <a
                :href="member.sns.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[var(--fg-primary)] underline underline-offset-4 hover:opacity-75"
              >
                Instagram ({{ member.sns.instagram }}) ↗
              </a>
            </dd>
          </div>
        </dl>

        <!-- 控えめな NOTE / 5 TRACKS トグル -->
        <details
          open
          class="border p-4 sm:p-5 space-y-4"
          style="border-color: var(--line-subtle); background-color: var(--surface-panel);"
        >
          <summary class="cursor-pointer list-none flex items-center justify-between font-mono text-xs tracking-[0.2em] text-[var(--fg-primary)]">
            <span>NOTE / 5 TRACKS</span>
            <span class="text-[10px] text-[var(--fg-muted)]">TOGGLE ↕</span>
          </summary>

          <div class="pt-4 border-t space-y-5" style="border-color: var(--line-subtle);">
            <div class="space-y-1.5">
              <p class="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-muted)]">AKISHIMA TIME NOTE</p>
              <p class="text-sm leading-relaxed text-[var(--fg-primary)]">
                「{{ member.note }}」
              </p>
            </div>

            <div class="space-y-2">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <p class="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-muted)]">RECENT 5 TRACKS</p>
                <p class="font-mono text-[10px] text-[var(--fg-muted)]">{{ member.tracksTaste }}</p>
              </div>
              <ol class="divide-y border-y font-mono text-xs" style="border-color: var(--line-subtle);">
                <li
                  v-for="(track, idx) in member.tracks"
                  :key="idx"
                  class="py-2 flex items-baseline gap-3 text-[var(--fg-secondary)] border-[var(--line-subtle)]"
                >
                  <span class="text-[10px] text-[var(--fg-muted)]">0{{ idx + 1 }}</span>
                  <span>{{ track }}</span>
                </li>
              </ol>
            </div>
          </div>
        </details>
      </div>
    </div>

    <div v-else class="py-16 border-y text-center space-y-4" style="border-color: var(--line-subtle);">
      <p class="font-mono text-xs tracking-[0.16em] text-[var(--fg-muted)]">404 / MEMBER NOT FOUND</p>
      <router-link
        to="/profile"
        class="inline-block font-mono text-xs tracking-[0.16em] px-4 py-2 border"
        style="border-color: var(--line-subtle);"
      >
        PROFILE一覧へ戻る
      </router-link>
    </div>
  </div>
</template>
