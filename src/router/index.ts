import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    // Public site (navbar + footer)
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/public/HomeView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/imoveis',
      name: 'listings',
      component: () => import('@/views/public/ListingsView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/imovel/:slug',
      name: 'property-detail',
      component: () => import('@/views/public/PropertyDetailView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/favoritos',
      name: 'favorites',
      component: () => import('@/views/public/FavoritesView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/sobre',
      name: 'about',
      component: () => import('@/views/public/AboutView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/contato',
      name: 'contact',
      component: () => import('@/views/public/ContactView.vue'),
      meta: { layout: 'public' },
    },

    // Auth (blank layout)
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/public/LoginView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/registro',
      name: 'register',
      component: () => import('@/views/public/RegisterView.vue'),
      meta: { layout: 'blank' },
    },
    {
      path: '/esqueci-senha',
      name: 'forgot-password',
      component: () => import('@/views/public/ForgotPasswordView.vue'),
      meta: { layout: 'blank' },
    },

    // App (guarded, sidebar layout)
    {
      path: '/app',
      name: 'dashboard',
      component: () => import('@/views/app/DashboardView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/imoveis',
      name: 'app-properties',
      component: () => import('@/views/app/PropertiesView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/leads',
      name: 'app-leads',
      component: () => import('@/views/app/LeadsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/visitas',
      name: 'app-visits',
      component: () => import('@/views/app/VisitsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },
    {
      path: '/app/configuracoes',
      name: 'app-settings',
      component: () => import('@/views/app/SettingsView.vue'),
      meta: { layout: 'app', requiresAuth: true },
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/app/NotFoundView.vue'),
      meta: { layout: 'blank' },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
