import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/t',
      name: 't',
      component: () => import('../views/template.vue')
    },
    {
      path: '/workSpace',
      name: 'workSpace',
      component: () => import('../views/WorkSpace.vue')
    },
  ],
})

export default router
