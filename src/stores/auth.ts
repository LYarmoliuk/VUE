import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authRepository } from '@/repositories/AuthRepository'
import type { LoginCredentials, AuthProfile } from '@/models/Auth'
import { TokenManager } from '@/models/Auth'

/**
 * Store для управління станом авторизації
 * Використовує Composition API синтаксис
 */
export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<AuthProfile | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Getters (computed)
  const isAuthenticated = computed(() => {
    return !!user.value && TokenManager.hasTokens()
  })

  const isAdmin = computed(() => {
    return user.value?.role === 'admin'
  })

  const userName = computed(() => {
    return user.value?.name || 'Guest'
  })

  // Actions

  /**
   * Авторизація користувача
   */
  async function login(credentials: LoginCredentials): Promise<boolean> {
    isLoading.value = true
    error.value = null

    try {
      // Виконуємо запит на авторизацію
      await authRepository.login(credentials)

      // Отримуємо профіль користувача
      const profile = await authRepository.getProfile()
      user.value = profile

      isLoading.value = false
      return true
    } catch (err: any) {
      isLoading.value = false
      error.value = err.response?.data?.message || 'Помилка авторизації'
      console.error('Login error:', err)
      return false
    }
  }

  /**
   * Завантажити профіль користувача
   */
  async function fetchProfile(): Promise<void> {
    if (!TokenManager.hasTokens()) {
      return
    }

    isLoading.value = true
    error.value = null

    try {
      const profile = await authRepository.getProfile()
      user.value = profile
      isLoading.value = false
    } catch (err: any) {
      isLoading.value = false
      error.value = err.response?.data?.message || 'Помилка завантаження профілю'
      console.error('Fetch profile error:', err)
      
      // Якщо токен невалідний, очищаємо дані
      logout()
    }
  }

  /**
   * Вихід з системи
   */
  async function logout(): Promise<void> {
    try {
      await authRepository.logout()
      user.value = null
      error.value = null
    } catch (err) {
      console.error('Logout error:', err)
    }
  }

  /**
   * Оновити токен
   */
  async function refreshToken(): Promise<boolean> {
    const refreshToken = TokenManager.getRefreshToken()
    
    if (!refreshToken) {
      logout()
      return false
    }

    try {
      await authRepository.refreshToken(refreshToken)
      await fetchProfile()
      return true
    } catch (err) {
      console.error('Refresh token error:', err)
      logout()
      return false
    }
  }

  /**
   * Перевірити авторизацію при завантаженні додатку
   */
  async function checkAuth(): Promise<void> {
    if (TokenManager.hasTokens()) {
      const token = TokenManager.getAccessToken()
      
      if (token && !TokenManager.isTokenExpired(token)) {
        await fetchProfile()
      } else {
        // Спробувати оновити токен
        const refreshed = await refreshToken()
        if (!refreshed) {
          logout()
        }
      }
    }
  }

  /**
   * Очистити помилки
   */
  function clearError(): void {
    error.value = null
  }

  // Повертаємо всі state, getters та actions
  return {
    // State
    user,
    isLoading,
    error,
    
    // Getters
    isAuthenticated,
    isAdmin,
    userName,
    
    // Actions
    login,
    logout,
    fetchProfile,
    refreshToken,
    checkAuth,
    clearError
  }
})