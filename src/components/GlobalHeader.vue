<template>
  <header
    class="fixed top-0 inset-x-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
    style="border-color: var(--line-subtle); background-color: color-mix(in srgb, var(--bg-current) 94%, transparent);"
  >
    <div class="max-w-6xl mx-auto px-5 sm:px-8 h-14 sm:h-16 flex items-center justify-between">
      <router-link
        to="/"
        class="inline-flex items-center py-1"
        aria-label="aquratum HOME"
        @click="closeDrawer"
      >
        <BrandLogo size="md" />
      </router-link>

      <!-- PC ナビゲーション（8項目） -->
      <nav class="hidden lg:flex items-center gap-6 xl:gap-5 xl:ml-auto xl:mr-6 font-mono text-[11px] tracking-[0.18em]" aria-label="グローバルナビゲーション">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link py-1 transition-colors"
          :class="isActive(item.to)
            ? 'is-active text-[var(--fg-primary)] font-medium'
            : 'text-[var(--fg-muted)] hover:text-[var(--fg-primary)]'"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <!-- PC：直近公演はヘッダーに常駐させ、本文を覆う下部バーを出さない -->
      <router-link
        v-if="nextLive"
        :to="`/schedule/${nextLive.id}`"
        class="next-chip hidden xl:inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] px-3 py-1.5 border transition-colors"
        style="border-color: var(--line-subtle);"
      >
        <span class="next-chip-dot" aria-hidden="true" />
        <span class="text-[var(--fg-muted)]">NEXT</span>
        <span class="text-[var(--fg-primary)]">{{ nextLive.date.slice(5) }} {{ nextLive.weekday }} {{ nextLive.venue.name }}</span>
      </router-link>

      <!-- SP ドローワートグル -->
      <button
        ref="toggleBtn"
        type="button"
        class="lg:hidden font-mono text-[11px] tracking-[0.2em] px-2.5 py-1.5 border text-[var(--fg-primary)]"
        style="border-color: var(--line-subtle);"
        :aria-expanded="drawerOpen ? 'true' : 'false'"
        aria-controls="mobile-nav-drawer"
        @click="toggleDrawer"
      >
        {{ drawerOpen ? 'CLOSE ×' : 'MENU ≡' }}
      </button>
    </div>

    <!-- 深度プログレス：スクロール進捗 --p を1pxの水平線で示す -->
    <span class="header-depth" aria-hidden="true" />

    <!-- SP ドロワー（Teleportでbackdrop-blurの包含ブロック外に出し全画面高を確保） -->
    <Teleport to="body">
      <div
        v-if="drawerOpen"
        id="mobile-nav-drawer"
        ref="drawerEl"
        class="lg:hidden fixed inset-x-0 top-14 bottom-0 z-50 bg-[#0F1722]/95 backdrop-blur-md text-[#F3F2EE] flex flex-col justify-between px-6 py-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="モバイルメニュー"
        @keydown="onDrawerKeydown"
      >
        <div>
          <router-link
            v-if="nextLive"
            :to="`/schedule/${nextLive.id}`"
            class="mb-6 flex items-center justify-between gap-3 min-h-[56px] px-4 py-3 bg-[#F3F2EE] text-[#0F1722] font-mono text-[11px] tracking-[0.14em]"
            @click="closeDrawer"
          >
            <span>
              <span class="block text-[#3B4652]">NEXT LIVE</span>
              <span class="block text-sm tracking-[0.06em]">{{ nextLive.date.slice(5) }} {{ nextLive.weekday }} {{ nextLive.venue.name }}</span>
            </span>
            <span aria-hidden="true">→</span>
          </router-link>
          <nav class="divide-y divide-slate-800 border-y border-slate-800">
            <router-link
              v-for="(item, idx) in navItems"
              :key="item.to"
              :to="item.to"
              class="flex items-center justify-between py-3.5 font-mono text-xs tracking-[0.22em]"
              :class="isActive(item.to) ? 'text-white font-medium' : 'text-slate-300 hover:text-white'"
              @click="closeDrawer"
            >
              <span>
                <span class="text-slate-500 mr-3">0{{ idx + 1 }}</span>{{ item.label }}
              </span>
              <span class="text-[11px] text-slate-400">{{ item.ja }}</span>
            </router-link>
          </nav>
        </div>

        <div class="pt-6 space-y-2 font-mono text-[11px] tracking-[0.16em] text-slate-400">
          <p>STRATUM WORKS LLC. / DEEPWATER TAPES</p>
          <p>AKISHIMA — TAMA — TOKYO</p>
        </div>
      </div>
    </Teleport>
  </header>
</template>

<script setup>
import { ref, nextTick, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import BrandLogo from './BrandLogo.vue'
import { scheduleList } from '../data/schedule'

const nextLive = scheduleList.find((item) => item.isNext) || scheduleList[0]

const route = useRoute()
const drawerOpen = ref(false)
const drawerEl = ref(null)
const toggleBtn = ref(null)

const navItems = [
  { label: 'HOME', ja: 'トップ', to: '/' },
  { label: 'NEWS', ja: 'お知らせ', to: '/news' },
  { label: 'SCHEDULE', ja: 'ライブ日程', to: '/schedule' },
  { label: 'PROFILE', ja: 'メンバー', to: '/profile' },
  { label: 'DISCOGRAPHY', ja: '音源・作品', to: '/discography' },
  { label: 'GOODS', ja: '物販・通販', to: '/goods' },
  { label: 'RULE', ja: '観覧・特典会規約', to: '/rule' },
  { label: 'CONTACT', ja: 'お問い合わせ', to: '/contact' },
]

function isActive(target) {
  if (target === '/') return route.path === '/'
  return route.path === target || route.path.startsWith(`${target}/`)
}

function closeDrawer() {
  if (!drawerOpen.value) return
  drawerOpen.value = false
  document.body.style.overflow = ''
}

async function toggleDrawer() {
  drawerOpen.value = !drawerOpen.value
  document.body.style.overflow = drawerOpen.value ? 'hidden' : ''
  if (drawerOpen.value) {
    await nextTick()
    const firstLink = drawerEl.value?.querySelector('a')
    firstLink?.focus()
  }
}

function onDrawerKeydown(e) {
  if (e.key === 'Escape') {
    closeDrawer()
    toggleBtn.value?.focus()
    return
  }
  if (e.key === 'Tab' && drawerEl.value) {
    const focusables = drawerEl.value.querySelectorAll('a, button')
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
.header-depth {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background: var(--fg-primary);
  transform: scaleX(var(--p, 0));
  transform-origin: left;
  opacity: 0.32;
}
.nav-link {
  position: relative;
}
.next-chip:hover {
  background-color: var(--fg-primary);
  color: var(--bg-current);
}
.next-chip:hover span {
  color: inherit;
}
.next-chip-dot {
  width: 6px;
  height: 6px;
  background: #9fb3c2;
}
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.5s var(--ease-out);
}
.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
  transform-origin: left;
}
</style>
