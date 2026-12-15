import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const LEGACY_MEMBER_MAP = {
  shizuku: 'shizuku',
  kujira: 'nagi',
  fuji: 'fumi',
  sena: 'sena',
  layer: 'rei',
}

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'aquratum official website' },
  },
  {
    path: '/news',
    name: 'news',
    component: () => import('../views/NewsView.vue'),
    meta: { title: 'NEWS | aquratum official website' },
  },
  {
    path: '/news/:id',
    name: 'news-detail',
    component: () => import('../views/NewsDetail.vue'),
    meta: { title: 'NEWS | aquratum official website' },
  },
  {
    path: '/schedule',
    name: 'schedule',
    component: () => import('../views/ScheduleView.vue'),
    meta: { title: 'SCHEDULE | aquratum official website' },
  },
  {
    path: '/schedule/:id',
    name: 'schedule-detail',
    component: () => import('../views/ScheduleDetailView.vue'),
    meta: { title: 'SCHEDULE | aquratum official website' },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/MembersView.vue'),
    meta: { title: 'PROFILE | aquratum official website' },
  },
  {
    path: '/profile/:id',
    name: 'profile-detail',
    component: () => import('../views/MemberDetail.vue'),
    meta: { title: 'PROFILE | aquratum official website' },
  },
  {
    path: '/discography',
    name: 'discography',
    component: () => import('../views/DiscographyView.vue'),
    meta: { title: 'DISCOGRAPHY | aquratum official website' },
  },
  {
    path: '/goods',
    name: 'goods',
    component: () => import('../views/GoodsView.vue'),
    meta: { title: 'GOODS | aquratum official website' },
  },
  {
    path: '/rule',
    name: 'rule',
    component: () => import('../views/RuleView.vue'),
    meta: { title: 'RULE | aquratum official website' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue'),
    meta: { title: 'CONTACT | aquratum official website' },
  },
  // 旧URL互換リダイレクト (/members -> /profile)
  {
    path: '/members',
    redirect: '/profile',
  },
  {
    path: '/members/:id',
    redirect: (to) => {
      const rawId = String(to.params.id || '')
      const mappedId = LEGACY_MEMBER_MAP[rawId] || rawId
      return {
        path: `/profile/${mappedId}`,
        query: to.query,
      }
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    const target = savedPosition || { top: 0 }
    if (to.path === from.path) return target
    // ページ遷移の退場アニメーション（0.28s）が終わってから位置を戻す
    return new Promise((resolve) => {
      window.setTimeout(() => resolve(target), 300)
    })
  },
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
