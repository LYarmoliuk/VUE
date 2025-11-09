// API Endpoints для всього проекту

export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    PROFILE: '/auth/profile',
    REFRESH_TOKEN: '/auth/refresh-token'
  },
  
  // Users endpoints
  USERS: {
    GET_ALL: '/users',
    GET_BY_ID: (id: number) => `/users/${id}`,
    CREATE: '/users',
    UPDATE: (id: number) => `/users/${id}`,
    DELETE: (id: number) => `/users/${id}`,
    CHECK_EMAIL: '/users/is-available'
  },
  
  // Categories (якщо потрібно)
  CATEGORIES: {
    GET_ALL: '/categories',
    GET_BY_ID: (id: number) => `/categories/${id}`
  },
  
  // Products (якщо потрібно)
  PRODUCTS: {
    GET_ALL: '/products',
    GET_BY_ID: (id: number) => `/products/${id}`
  }
} as const

// Типи для endpoints
export type ApiEndpoints = typeof API_ENDPOINTS