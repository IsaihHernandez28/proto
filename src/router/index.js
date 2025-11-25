import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/login.vue'
import tutorias from '@/views/tutorias.vue'
import AgendarTutorias from '@/views/agendarTutorias.vue'

const routes = [
  { path: '/', component: Login, meta: { loginHeader: true } },
  { path: '/tutorias', component: tutorias },
  { path: '/agendarTutorias', component: AgendarTutorias },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
