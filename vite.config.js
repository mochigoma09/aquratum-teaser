import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // デフォルトは既存の /aquratum/ 配信を維持。CF Pages等ルート配信時は VITE_BASE=/ で切替可能
  const base = env.VITE_BASE || '/aquratum/'
  return {
    plugins: [vue()],
    base,
  }
})
