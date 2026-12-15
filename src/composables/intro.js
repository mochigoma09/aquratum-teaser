import { ref } from 'vue'

const INTRO_KEY = 'aqr-intro-seen'

export const introPending = ref(
  typeof document !== 'undefined' && document.documentElement.dataset.intro === '1'
)

export function finishIntro() {
  introPending.value = false
  delete document.documentElement.dataset.intro
  try {
    sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    // sessionStorage が使えない環境では毎回再生する
  }
}
