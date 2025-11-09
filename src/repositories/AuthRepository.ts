import axiosInstance from '@/api/axiosInstance'
import { API_ENDPOINTS } from '@/api/endpoints'
import type {
  LoginCredentials,
  AuthResponse,
  AuthProfile,
  RefreshTokenRequest
} from '@/models/Auth'
import { TokenManager } from '@/models/Auth'
import type { AxiosResponse } from 'axios'

/**
 * Репозиторій для роботи з авторизацією
 */
export class AuthRepository {
  /**
   * Авторизація користувача
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response: AxiosResponse<AuthResponse> = await axiosInstance.post(
        API_ENDPOINTS.AUTH.LOGIN,
        credentials
      )

      const { access_token, refresh_token } = response.data

      // Зберігаємо токени в localStorage
      TokenManager.setTokens(access_token, refresh_token)

      return response.data
    } catch (error) {
      console.error('Error during login:', error)
      throw error
    }
  }

  /**
   * Отримати профіль поточного користувача
   */
  async getProfile(): Promise<AuthProfile> {
    try {
      const response: AxiosResponse<AuthProfile> = await axiosInstance.get(
        API_ENDPOINTS.AUTH.PROFILE
      )
      return response.data
    } catch (error) {
      console.error('Error fetching profile:', error)
      throw error
    }
  }

  /**
   * Оновити access token за допомогою refresh token
   */
  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    try {
      const response: AxiosResponse<AuthResponse> = await axiosInstance.post(
        API_ENDPOINTS.AUTH.REFRESH_TOKEN,
        { refreshToken } as RefreshTokenRequest
      )

      const { access_token, refresh_token } = response.data

      // Оновлюємо токени
      TokenManager.setTokens(access_token, refresh_token)

      return response.data
    } catch (error) {
      console.error('Error refreshing token:', error)
      // Якщо не вдалося оновити токен, видаляємо старі
      TokenManager.clearTokens()
      throw error
    }
  }

  /**
   * Вихід з системи (logout)
   */
  async logout(): Promise<void> {
    try {
      // Видаляємо токени з localStorage
      TokenManager.clearTokens()
      
      // Можна додати запит до API для інвалідації токена на сервері
      // await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT)
    } catch (error) {
      console.error('Error during logout:', error)
      throw error
    }
  }

  /**
   * Перевірити чи користувач авторизований
   */
  isAuthenticated(): boolean {
    const token = TokenManager.getAccessToken()
    
    if (!token) return false
    
    // Перевіряємо чи токен не прострочений
    return !TokenManager.isTokenExpired(token)
  }

  /**
   * Отримати поточний access token
   */
  getAccessToken(): string | null {
    return TokenManager.getAccessToken()
  }

  /**
   * Отримати поточний refresh token
   */
  getRefreshToken(): string | null {
    return TokenManager.getRefreshToken()
  }
}

// Експортуємо єдиний екземпляр репозиторія (Singleton pattern)
export const authRepository = new AuthRepository()