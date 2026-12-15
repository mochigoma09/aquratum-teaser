<template>
  <header
    class="fixed top-0 inset-x-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
    style="border-color: var(--line-subtle); background-color: color-mix(in srgb, var(--bg-current) 84%, transparent);"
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
      <nav class="hidden lg:flex items-center gap-6 font-mono text-[11px] tracking-[0.18em]" aria-label="グローバルナビゲーション">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="py-1 border-b transition-colors"
          :class="isActive(item.to)
            ? 'border-current text-[var(--fg-primary)] font-medium'
            : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg-primary)]'"
        >
          {{ item.label }}
        </router-link>
      </nav>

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
            <span class="text-[10px] text-slate-400">{{ item.ja }}</span>
          </router-link>
        </nav>

        <div class="pt-6 space-y-2 font-mono text-[10px] tracking-[0.16em] text-slate-400">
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
