<script setup>
import { ref } from 'vue'
import { groupProfile } from '../data/members'

const copiedAddress = ref(false)

async function copyPostal() {
  try {
    await navigator.clipboard.writeText(groupProfile.postalAddress)
    copiedAddress.value = true
    setTimeout(() => {
      copiedAddress.value = false
    }, 1800)
  } catch {
    copiedAddress.value = false
  }
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-12">
    <header class="border-b pb-6 space-y-2" style="border-color: var(--line-subtle);">
      <h1 v-reveal:mask="90" class="text-2xl sm:text-4xl font-normal tracking-tight text-[var(--fg-primary)]">
        Contact &amp; Mail
      </h1>
      <p class="text-xs sm:text-sm text-[var(--fg-secondary)]">
        ライブ出演ブッキング・メディア取材・制作のご相談、およびお手紙郵送窓口のご案内
      </p>
    </header>

    <div class="grid md:grid-cols-2 gap-8 items-start">
      <!-- 業務お問い合わせ（Googleフォーム導線） -->
      <section
        class="border p-6 space-y-5"
        style="border-color: var(--line-subtle); background-color: var(--surface-panel);"
      >
        <div class="space-y-1.5 border-b pb-3" style="border-color: var(--line-subtle);">
          <p class="font-mono text-[11px] tracking-[0.2em] text-[var(--fg-muted)]">BUSINESS &amp; BOOKING</p>
          <h2 class="text-lg font-medium text-[var(--fg-primary)]">出演・取材・お問い合わせ窓口</h2>
        </div>

        <p class="text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)]">
          イベント出演ブッキング、取材・タイアップ、楽曲制作に関するお問い合わせは、以下の専用受付フォームよりご連絡ください（通常2〜3営業日以内に担当よりご返信いたします）。
        </p>

        <div class="pt-1">
          <a
            href="https://docs.google.com/forms/"
            target="_blank"
            rel="noopener noreferrer"
            class="block w-full text-center font-mono text-xs tracking-[0.16em] py-3 bg-[#0F1722] text-[#F3F2EE] hover:bg-[#2B3E50] transition-colors"
          >
            OPEN INQUIRY FORM (Google Forms) ↗
          </a>
        </div>
      </section>

      <!-- お手紙・郵送窓口 -->
      <section
        class="border p-6 space-y-5"
        style="border-color: var(--line-subtle); background-color: var(--surface-panel);"
      >
        <div class="space-y-1.5 border-b pb-3" style="border-color: var(--line-subtle);">
          <p class="font-mono text-[11px] tracking-[0.2em] text-[var(--fg-muted)]">FAN LETTER</p>
          <h2 class="text-lg font-medium text-[var(--fg-primary)]">お手紙・郵送窓口</h2>
        </div>

        <p class="text-xs sm:text-sm leading-relaxed text-[var(--fg-secondary)]">
          メンバー宛のお手紙は会場のプレゼントBOXのほか、下記事務局宛ての郵送でもお預かりしております。外装に必ず宛先メンバー名をご記入ください。
        </p>

        <div class="p-3 border space-y-2" style="border-color: var(--line-subtle);">
          <p class="font-mono text-[11px] tracking-[0.16em] text-[var(--fg-muted)]">POSTAL ADDRESS</p>
          <p class="text-xs sm:text-sm leading-relaxed text-[var(--fg-primary)]">
            {{ groupProfile.postalAddress }}
          </p>
          <button
            type="button"
            class="font-mono px-3 py-1 border text-[11px] tracking-[0.14em] text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
            style="border-color: var(--line-subtle);"
            @click="copyPostal"
          >
            {{ copiedAddress ? 'COPIED ADDRESS' : 'COPY POSTAL ADDRESS' }}
          </button>
        </div>

        <div class="text-xs text-[var(--fg-muted)] space-y-1.5 pt-1">
          <p>※ぬいぐるみ、生モノ・開封済み食品、3万円以上の高額品、金券、連絡先記載物等はお受け取りできません（受取不可品目は処分・返却不可となります）。</p>
          <p>
            <router-link to="/rule" class="font-mono text-[11px] text-[var(--fg-primary)] underline underline-offset-4">
              お手紙・差し入れ規定を詳しく見る (RULE) →
            </router-link>
          </p>
        </div>
      </section>
    </div>
  </div>
</template>
