<script setup>
import markA from '../assets/images/logo/mark-a.webp'
import markArc1 from '../assets/images/logo/mark-arc1.webp'
import markArc2 from '../assets/images/logo/mark-arc2.webp'
import markArc3 from '../assets/images/logo/mark-arc3.webp'
import wordmark from '../assets/images/logo/wordmark.webp'

defineProps({
  // lockup: マーク上・ワードマーク下 / word: ワードマークのみ / mark: マークのみ
  parts: {
    type: String,
    default: 'lockup',
  },
  label: {
    type: String,
    default: 'aquratum',
  },
  decorative: {
    type: Boolean,
    default: false,
  },
})

const mask = (src) => ({ '--src': `url(${src})` })
</script>

<template>
  <div
    class="echo"
    :class="`echo--${parts}`"
    :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : label"
    :aria-hidden="decorative ? 'true' : undefined"
  >
    <div v-if="parts !== 'word'" class="echo-mark">
      <span class="echo-layer echo-arc echo-arc3" :style="mask(markArc3)" />
      <span class="echo-layer echo-arc echo-arc2" :style="mask(markArc2)" />
      <span class="echo-layer echo-arc echo-arc1" :style="mask(markArc1)" />
      <span class="echo-layer echo-a" :style="mask(markA)" />
    </div>
    <div v-if="parts !== 'mark'" class="echo-word" :style="mask(wordmark)" />
  </div>
</template>

<style scoped>
.echo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.09em;
  transition:
    --echo-a var(--echo-dur, 0s) var(--ease-out),
    --echo-1 var(--echo-dur, 0s) var(--ease-out) calc(var(--echo-step, 0s) * 1),
    --echo-2 var(--echo-dur, 0s) var(--ease-out) calc(var(--echo-step, 0s) * 2),
    --echo-3 var(--echo-dur, 0s) var(--ease-out) calc(var(--echo-step, 0s) * 3),
    --echo-word var(--echo-dur, 0s) var(--ease-inout) calc(var(--echo-step, 0s) * 2.5);
}
.echo-mark {
  position: relative;
  width: 48%;
  aspect-ratio: 720 / 516;
}
.echo--mark .echo-mark {
  width: 100%;
}
.echo-layer,
.echo-word {
  background-color: currentColor;
  -webkit-mask: var(--src) center / 100% 100% no-repeat;
  mask: var(--src) center / 100% 100% no-repeat;
}
.echo-layer {
  position: absolute;
  inset: 0;
}
.echo-a {
  opacity: var(--echo-a);
  transform: scale(calc(0.7 + 0.3 * var(--echo-a)));
}
.echo-arc {
  transform-origin: 50% 50%;
}
.echo-arc1 {
  opacity: var(--echo-1);
  transform: scale(calc(0.78 + 0.22 * var(--echo-1)));
}
.echo-arc2 {
  opacity: var(--echo-2);
  transform: scale(calc(0.8 + 0.2 * var(--echo-2)));
}
.echo-arc3 {
  opacity: var(--echo-3);
  transform: scale(calc(0.82 + 0.18 * var(--echo-3)));
}
.echo-word {
  width: 100%;
  aspect-ratio: 1656 / 355;
  clip-path: inset(-2% calc((1 - var(--echo-word)) * 100%) -2% 0);
}
</style>
