// Модель Auth згідно з Platzi Fake API

// Дані для входу
export interface LoginCredentials {
  email: string
  password: string
}

// Відповідь від сервера при успішному логіні
export interface AuthResponse {
  access_token: string
  refresh_token: string
}

// Дані профілю користувача
export interface AuthProfile {
  id: number
  email: string
  name: string
  role: 'customer' | 'admin'
  avatar: string
  creationAt?: string
  updatedAt?: string
}

// Дані для рефреш токена
export interface RefreshTokenRequest {
  refreshToken: string
}

// Стан авторизації
export interface AuthState {
  isAuthenticated: boolean
  user: AuthProfile | null
  accessToken: string | null
  refreshToken: string | null
}

// Помилки авторизації
export interface AuthError {
  message: string
  statusCode?: number
}

// Клас для роботи з токенами
export class TokenManager {
  private static readonly ACCESS_TOKEN_KEY = 'access_token'
  private static readonly REFRESH_TOKEN_KEY = 'refresh_token'

  // Зберегти токени
  static setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(this.ACCESS_TOKEN_KEY, accessToken)
    localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken)
  }

  // Отримати access token
  static getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_TOKEN_KEY)
  }

  // Отримати refresh token
  static getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY)
  }

  // Видалити токени
  static clearTokens(): void {
    localStorage.removeItem(this.ACCESS_TOKEN_KEY)
    localStorage.removeItem(this.REFRESH_TOKEN_KEY)
  }

  // Перевірити чи є токени
  static hasTokens(): boolean {
    return !!this.getAccessToken() && !!this.getRefreshToken()
  }

  // Декодувати JWT токен (без верифікації)
  static decodeToken(token: string): any {
    try {
      const base64Url = token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      )
      return JSON.parse(jsonPayload)
    } catch (error) {
      console.error('Error decoding token:', error)
      return null
    }
  }

  // Перевірити чи токен не прострочений
  static isTokenExpired(token: string): boolean {
    const decoded = this.decodeToken(token)
    if (!decoded || !decoded.exp) return true
    
    const currentTime = Date.now() / 1000
    return decoded.exp < currentTime
  }
}