<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 bg-[#0F1722]/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-project-title"
      @click.self="$emit('close')"
    >
      <div class="w-full max-w-lg bg-[#F3F2EE] text-[#0F1722] border border-[#3B4652]/40 p-6 sm:p-8 space-y-5">
        <div class="flex items-start justify-between border-b border-[#3B4652]/25 pb-3">
          <div>
            <p class="font-mono text-[11px] tracking-[0.22em] text-[#475569]">PROJECT SPECIFICATION</p>
            <h2 id="about-project-title" class="text-base sm:text-lg font-medium mt-1">
              About This Project
            </h2>
          </div>
          <button
            type="button"
            class="font-mono text-xs tracking-[0.16em] text-[#3B4652] hover:text-[#0F1722] px-2 py-1"
            @click="$emit('close')"
          >
            CLOSE ×
          </button>
        </div>

        <div class="space-y-3 text-xs sm:text-sm leading-relaxed text-[#1E293B]">
          <p>
            本ウェブサイトに登場するアイドルグループ「<strong>aquratum</strong>（アクラタム）」、運営法人「STRATUM WORKS LLC.」、自主レーベル「DEEPWATER TAPES」、所属メンバー5名、楽曲タイトル、および郵送先番地は、ポートフォリオおよびWebアートディレクション検証のために設計された<strong>架空のシミュレーション企画</strong>です。
          </p>
          <p>
            掲載されているライブハウス名・商業施設名・鉄道路線名は東京都多摩エリアおよび都内に実在する施設を文脈上のモデルとして表記しておりますが、実際の各施設・店舗・実在の団体とは一切関係ございません。各会場へのお問い合わせはお控えください。
          </p>
          <p>
            掲載ビジュアルは統一衣装・撮影ディレクション仕様に基づき制作されたコンセプトアートワークです。
          </p>
        </div>

        <div class="pt-3 border-t border-[#3B4652]/20 flex items-center justify-between font-mono text-[11px] text-[#475569]">
          <span>STACK: Vue 3 + Vite + Tailwind CSS (Zero-Cost Static)</span>
          <button
            type="button"
            class="bg-[#0F1722] text-[#F3F2EE] px-4 py-1.5 tracking-[0.16em]"
            @click="$emit('close')"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  open: { type: Boolean, default: false },
})
defineEmits(['close'])
</script>
