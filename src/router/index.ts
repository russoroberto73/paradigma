import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/operatori',
      name: 'Operatori',
      component: () => import('@/views/Operatori.vue'),
    },
    {
      path: '/utenti',
      name: 'Utenti',
      component: () => import('@/views/Utenti.vue'),
    },
    {
      path: '/fasceorarie',
      name: 'FasceOrarie',
      component: () => import('@/views/FasceOrarie.vue'),
    },
    {
      path: '/iniziative',
      name: 'Iniziative',
      component: () => import('@/views/Iniziative.vue'),
    },
    {
      path: '/Calendario/:id',
      name: 'Calendario',
      component: () => import('@/views/Calendario.vue')
    },
    {
      path: '/iniziative-fasceorarie',
      name: 'IniziativeFasceOrarie',
      component: () => import('@/views/IniziativeFasceOrarie.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFound.vue')
    }
  ],
})

export default router
