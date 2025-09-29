import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../views/HeroList.vue') },
  { path: '/heroes/new', component: () => import('../views/HeroForm.vue') },
  { path: '/heroes/:id', component: () => import('../views/HeroDetails.vue') },
  { path: '/heroes/:id/edit', component: () => import('../views/HeroForm.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router