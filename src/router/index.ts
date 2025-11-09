import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'Головна',
        requiresAuth: false
      }
    },
    {
      path: '/about',
      name: 'about',
      // Lazy loading для оптимізації
      component: () => import('@/views/AboutView.vue'),
      meta: {
        title: 'Про нас',
        requiresAuth: false
      }
    },
    {
      path: '/lottery',
      name: 'lottery',
      component: () => import('@/views/LotteryView.vue'),
      meta: {
        title: 'Лотерея',
        requiresAuth: true // Доступ тільки для авторизованих
      }
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('@/views/UsersListView.vue'),
      meta: {
        title: 'Користувачі',
        requiresAuth: false
      }
    },
    {
      path: '/users/:id',
      name: 'user-detail',
      component: () => import('@/views/UserDetailView.vue'),
      meta: {
        title: 'Деталі користувача',
        requiresAuth: false
      },
      props: true // Передає параметр id як prop в компонент
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: {
        title: 'Вхід',
        requiresAuth: false,
        guestOnly: true // Тільки для неавторизованих
      }
    },
    {
      path: '/test-auth',
      name: 'test-auth',
      component: () => import('@/views/TestAuthView.vue'),
      meta: {
        title: 'Тестування авторизації',
        requiresAuth: false
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: {
        title: '404 - Сторінка не знайдена',
        requiresAuth: false
      }
    }
  ],
  // Додаємо scroll behavior для плавної прокрутки
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// Navigation Guard - перевірка авторизації перед переходом
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Встановлюємо title сторінки
  document.title = `${to.meta.title || 'Vue Lottery'} | Lottery App`

  // Перевіряємо авторизацію при першому завантаженні
  if (!authStore.user && authStore.isAuthenticated) {
    await authStore.checkAuth()
  }

  // Якщо маршрут вимагає авторизації
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Перенаправляємо на сторінку логіну
    next({
      name: 'login',
      query: { redirect: to.fullPath } // Зберігаємо URL для редіректу після логіну
    })
    return
  }

  // Якщо сторінка тільки для гостей (login) і користувач вже авторизований
  if (to.meta.guestOnly && authStore.isAuthenticated) {
    next({ name: 'home' })
    return
  }

  // Все ОК, продовжуємо навігацію
  next()
})

// After navigation hook - для додаткової логіки після переходу
router.afterEach((to, from) => {
  // Можна додати аналітику, логування, тощо
  console.log(`Navigated from ${from.path} to ${to.path}`)
})

export default router