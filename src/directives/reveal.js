// clip-path で隠す演出は対象自身の可視面積が0になり IntersectionObserver が発火しないため、親要素を監視する
const CLIPPED = new Set(['mask', 'image'])
const targets = new Map()
let observer = null

function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const els = targets.get(entry.target)
        els?.forEach((el) => el.classList.add('is-in'))
        targets.delete(entry.target)
        observer.unobserve(entry.target)
      })
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 }
  )
  return observer
}

// 高速スクロールやスクロール復元で監視範囲を飛び越えた要素も、画面より上にあれば表示済みにする
let sweepQueued = false
function sweep() {
  sweepQueued = false
  const limit = window.innerHeight * 0.9
  targets.forEach((els, target) => {
    if (target.getBoundingClientRect().top >= limit) return
    els.forEach((el) => el.classList.add('is-in'))
    targets.delete(target)
    observer?.unobserve(target)
  })
}
function queueSweep() {
  if (sweepQueued || !targets.size) return
  sweepQueued = true
  requestAnimationFrame(sweep)
}
if (typeof window !== 'undefined') {
  window.addEventListener('scroll', queueSweep, { passive: true })
}

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export default {
  mounted(el, binding) {
    el.classList.add('rv')
    if (binding.arg) el.dataset.rv = binding.arg
    const delay = typeof binding.value === 'number' ? binding.value : binding.value?.delay
    if (delay) el.style.setProperty('--rv-d', `${delay}ms`)

    const io = getObserver()
    if (!io || prefersReducedMotion()) {
      el.classList.add('is-in')
      return
    }
    const target = CLIPPED.has(binding.arg) && el.parentElement ? el.parentElement : el
    el._rvTarget = target
    if (!targets.has(target)) {
      targets.set(target, new Set())
      io.observe(target)
    }
    targets.get(target).add(el)
  },
  unmounted(el) {
    const target = el._rvTarget
    if (!target) return
    const els = targets.get(target)
    if (!els) return
    els.delete(el)
    if (!els.size) {
      targets.delete(target)
      observer?.unobserve(target)
    }
  },
}
