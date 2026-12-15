<script setup>
// ロゴと同じ文法の見出し：文字を上下2層に分け、登場時に左右から寄って揃い、水平線が貫通する
defineProps({
  text: {
    type: String,
    required: true,
  },
  tag: {
    type: String,
    default: 'h2',
  },
  delay: {
    type: Number,
    default: 0,
  },
})
</script>

<template>
  <component :is="tag" v-reveal:strata="delay" class="sh">
    <span class="sh-layer sh-top">{{ text }}</span>
    <span class="sh-layer sh-bottom" aria-hidden="true">{{ text }}</span>
    <span class="sh-line" aria-hidden="true" />
  </component>
</template>

<style scoped>
.sh {
  position: relative;
  display: inline-block;
  font-family: 'Inter', 'Noto Sans JP', sans-serif;
  font-weight: 300;
  font-size: clamp(26px, 2.5vw, 36px);
  line-height: 1.15;
  letter-spacing: 0.01em;
  color: var(--fg-primary);
  padding-right: 0.5em;
}
.sh-layer {
  display: block;
  white-space: nowrap;
  transition: transform 1.3s var(--ease-out) var(--rv-d, 0ms);
}
.sh-top {
  clip-path: inset(0 0 46% 0);
  transform: translate3d(calc(0.03em - 0.14em * (1 - var(--sh, 0))), 0, 0);
}
.sh-bottom {
  position: absolute;
  inset: 0 auto auto 0;
  clip-path: inset(54.5% 0 0 0);
  transform: translate3d(calc(0.14em * (1 - var(--sh, 0))), 0, 0);
}
/* 線は語の外側へ伸ばす（字面を貫くと取り消し線に読めるため） */
.sh-line {
  position: absolute;
  left: calc(100% - 0.35em);
  width: 2.4em;
  top: 50.2%;
  height: 1px;
  background: currentColor;
  opacity: 0.42;
  transform: scaleX(var(--sh, 0));
  transform-origin: left;
  transition: transform 1.2s var(--ease-inout) calc(var(--rv-d, 0ms) + 120ms);
}
.sh.is-in {
  --sh: 1;
}
.sh:not(.is-in) .sh-layer {
  opacity: 0;
}
.sh .sh-layer {
  transition-property: transform, opacity;
}

@media (prefers-reduced-motion: reduce) {
  .sh {
    --sh: 1;
  }
  .sh .sh-layer {
    opacity: 1 !important;
  }
}
</style>
