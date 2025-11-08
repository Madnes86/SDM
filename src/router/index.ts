import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
        {
            path: '/',
            name: 'Register',
            component: () => import('@/views/Register.vue')
        },
        {
            path: '/access',
            name: 'Access',
            component: () => import('@/views/Access.vue')
        },
        {
            path: '/policy',
            name: 'Policy',
            component: () => import('@/views/Policy.vue')
        }
  ]
})

export default router
