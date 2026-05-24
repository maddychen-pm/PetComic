import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import AppLayout from '@/components/AppLayout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/pages/HomePage.vue'),
        meta: { navKey: 'home' },
      },
      {
        path: 'create',
        name: 'Create',
        component: () => import('@/pages/CreatePage.vue'),
        meta: { navKey: 'create' },
      },
      {
        path: 'works/:id',
        name: 'WorkResult',
        component: () => import('@/pages/WorkResultPage.vue'),
        meta: { navKey: 'create' },
      },
      {
        path: 'pets',
        name: 'PetsList',
        component: () => import('@/pages/PetsListPage.vue'),
        meta: { navKey: 'pets' },
      },
      {
        path: 'pets/:id',
        name: 'PetDetail',
        component: () => import('@/pages/PetDetailPage.vue'),
        meta: { navKey: 'pets' },
      },
      {
        path: 'history',
        name: 'History',
        component: () => import('@/pages/HistoryPage.vue'),
        meta: { navKey: 'history' },
      },
      {
        path: 'timeline',
        name: 'CompanionTimeline',
        component: () => import('@/pages/CompanionTimelinePage.vue'),
        meta: { navKey: 'timeline' },
      },
      {
        path: 'weekly-summary',
        redirect: '/timeline',
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
