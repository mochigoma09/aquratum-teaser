<template>
  <footer
    class="relative z-10 border-t mt-20 pb-24 sm:pb-28 transition-colors duration-200"
    style="border-color: var(--line-subtle);"
  >
    <div class="max-w-6xl mx-auto px-5 sm:px-8 pt-12 space-y-10">
      <div class="grid md:grid-cols-[1.2fr_1fr] gap-8 items-start">
        <div class="space-y-3">
          <BrandLogo size="md" />
          <p class="text-xs leading-relaxed text-[var(--fg-secondary)] max-w-md">
            {{ groupProfile.bioLines[0] }}<br />
            {{ groupProfile.bioLines[1] }}
          </p>
          <p class="font-mono text-[11px] tracking-[0.14em] text-[var(--fg-muted)]">
            since {{ groupProfile.since }} / {{ groupProfile.agency }} / {{ groupProfile.label }}
          </p>
        </div>

        <div class="grid grid-cols-2 gap-6 font-mono text-[11px]">
          <div class="space-y-2">
            <p class="text-[10px] tracking-[0.2em] text-[var(--fg-muted)]">DIRECTORY</p>
            <ul class="space-y-1.5 tracking-[0.14em]">
              <li><router-link to="/news" class="hover:underline">NEWS</router-link></li>
              <li><router-link to="/schedule" class="hover:underline">SCHEDULE</router-link></li>
              <li><router-link to="/profile" class="hover:underline">PROFILE</router-link></li>
              <li><router-link to="/discography" class="hover:underline">DISCOGRAPHY</router-link></li>
            </ul>
          </div>
          <div class="space-y-2">
            <p class="text-[10px] tracking-[0.2em] text-[var(--fg-muted)]">INFORMATION</p>
            <ul class="space-y-1.5 tracking-[0.14em]">
              <li><router-link to="/goods" class="hover:underline">GOODS</router-link></li>
              <li><router-link to="/rule" class="hover:underline">RULE</router-link></li>
              <li><router-link to="/contact" class="hover:underline">CONTACT</router-link></li>
              <li>
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="hover:underline"
                >
                  X ({{ groupProfile.officialX }}) ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        class="pt-6 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[10px] tracking-[0.14em] text-[var(--fg-muted)]"
        style="border-color: var(--line-subtle);"
      >
        <span>© 2025–2026 {{ groupProfile.agency }} / {{ groupProfile.label }}. All Rights Reserved.</span>
        <button
          type="button"
          class="text-left sm:text-right underline underline-offset-4 opacity-75 hover:opacity-100 transition-opacity"
          @click="aboutOpen = true"
        >
          About This Project
        </button>
      </div>
    </div>

    <AboutProjectModal :open="aboutOpen" @close="aboutOpen = false" />
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import { groupProfile } from '../data/members'
import BrandLogo from './BrandLogo.vue'
import AboutProjectModal from './AboutProjectModal.vue'

const aboutOpen = ref(false)
</script>
