import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'

// Базова URL для API
const BASE_URL = 'https://api.escuelajs.co/api/v1'

// Створюємо екземпляр Axios з базовою конфігурацією
const axiosInstance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 секунд
  headers: {
    'Content-Type': 'application/json'
  }
})

// Interceptor для додавання JWT токена до кожного запиту
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Отримуємо токен з localStorage
    const token = localStorage.getItem('access_token')
    
    // Якщо токен існує, додаємо його до headers
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Interceptor для обробки відповідей та помилок
axiosInstance.interceptors.response.use(
  (response) => {
    // Просто повертаємо дані
    return response
  },
  (error) => {
    // Обробка помилок
    if (error.response) {
      // Сервер відповів з помилкою
      switch (error.response.status) {
        case 401:
          // Неавторизований - видаляємо токен і перенаправляємо на login
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          window.location.href = '/login'
          break
        case 403:
          console.error('Доступ заборонено')
          break
        case 404:
          console.error('Ресурс не знайдено')
          break
        case 500:
          console.error('Помилка сервера')
          break
      }
    } else if (error.request) {
      // Запит був відправлений, але відповіді не отримано
      console.error('Немає відповіді від сервера')
    } else {
      // Щось пішло не так при налаштуванні запиту
      console.error('Помилка:', error.message)
    }
    
    return Promise.reject(error)
  }
)

export default axiosInstance