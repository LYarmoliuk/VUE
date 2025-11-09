<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { TokenManager } from '@/models/Auth'
import BaseButton from '@/components/ui/BaseButton.vue'

const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)
const accessToken = computed(() => TokenManager.getAccessToken())
const refreshToken = computed(() => TokenManager.getRefreshToken())

const checkTokenExpiry = () => {
  const token = TokenManager.getAccessToken()
  if (token) {
    const isExpired = TokenManager.isTokenExpired(token)
    const decoded = TokenManager.decodeToken(token)
    console.log('Token expired:', isExpired)
    console.log('Token decoded:', decoded)
    alert(`Token expired: ${isExpired}\nCheck console for details`)
  }
}

const testProtectedRoute = () => {
  window.location.href = '/lottery'
}

const clearStorage = () => {
  TokenManager.clearTokens()
  authStore.user = null
  alert('Tokens cleared! Reload page.')
}
</script>

<template>
  <div class="test-auth-view">
    <div class="container">
      <h1 class="page-title">🧪 Тестування Авторизації</h1>

      <!-- Auth Status -->
      <div class="test-section">
        <h2 class="section-title">Статус Авторизації</h2>
        <div class="status-card" :class="{ 'status-success': isAuthenticated, 'status-error': !isAuthenticated }">
          <div class="status-indicator">
            {{ isAuthenticated ? '✅' : '❌' }}
          </div>
          <div class="status-text">
            <strong>{{ isAuthenticated ? 'Авторизовано' : 'Не авторизовано' }}</strong>
          </div>
        </div>
      </div>

      <!-- User Info -->
      <div v-if="user" class="test-section">
        <h2 class="section-title">Інформація про користувача</h2>
        <div class="info-card">
          <div class="info-row">
            <span class="info-label">ID:</span>
            <span class="info-value">{{ user.id }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Ім'я:</span>
            <span class="info-value">{{ user.name }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Email:</span>
            <span class="info-value">{{ user.email }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Роль:</span>
            <span class="info-value">
              <span class="role-badge" :class="{ 'role-admin': user.role === 'admin' }">
                {{ user.role }}
              </span>
            </span>
          </div>
        </div>
      </div>

      <!-- Tokens -->
      <div class="test-section">
        <h2 class="section-title">Токени</h2>
        <div class="token-card">
          <div class="token-item">
            <strong>Access Token:</strong>
            <code class="token-value">{{ accessToken || 'Немає' }}</code>
          </div>
          <div class="token-item">
            <strong>Refresh Token:</strong>
            <code class="token-value">{{ refreshToken || 'Немає' }}</code>
          </div>
        </div>
      </div>

      <!-- Test Actions -->
      <div class="test-section">
        <h2 class="section-title">Тести</h2>
        <div class="test-actions">
          <BaseButton variant="primary" @click="checkTokenExpiry" :disabled="!accessToken">
            🔍 Перевірити токен
          </BaseButton>
          <BaseButton variant="warning" @click="testProtectedRoute">
            🔒 Тест Protected Route (/lottery)
          </BaseButton>
          <BaseButton variant="success" @click="authStore.fetchProfile" :disabled="!isAuthenticated">
            👤 Оновити профіль
          </BaseButton>
          <BaseButton variant="danger" @click="clearStorage">
            🗑️ Очистити токени
          </BaseButton>
        </div>
      </div>

      <!-- Repository Pattern Info -->
      <div class="test-section">
        <h2 class="section-title">Repository Pattern</h2>
        <div class="info-card">
          <p><strong>✅ BaseRepository:</strong> Базовий клас з CRUD операціями</p>
          <p><strong>✅ UserRepository:</strong> extends BaseRepository для користувачів</p>
          <p><strong>✅ AuthRepository:</strong> Авторизація з JWT</p>
          <p><strong>✅ Singleton Pattern:</strong> Експорт єдиного екземпляру</p>
        </div>
      </div>

      <!-- VeeValidate Info -->
      <div class="test-section">
        <h2 class="section-title">VeeValidate</h2>
        <div class="info-card">
          <p><strong>✅ Використано в LoginView</strong></p>
          <p><strong>✅ Yup валідаційна схема</strong></p>
          <p><strong>✅ useForm, defineField hooks</strong></p>
          <p><strong>✅ Валідація email та password</strong></p>
        </div>
      </div>

      <!-- Navigation -->
      <div class="test-section">
        <h2 class="section-title">Навігація</h2>
        <div class="test-actions">
          <router-link :to="{ name: 'home' }">
            <BaseButton variant="outline">🏠 Головна</BaseButton>
          </router-link>
          <router-link :to="{ name: 'login' }">
            <BaseButton variant="outline">🔐 Логін</BaseButton>
          </router-link>
          <router-link :to="{ name: 'lottery' }">
            <BaseButton variant="outline">🎰 Лотерея</BaseButton>
          </router-link>
          <router-link :to="{ name: 'users' }">
            <BaseButton variant="outline">👥 Користувачі</BaseButton>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.test-auth-view {
  min-height: calc(100vh - 70px);
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #faf5ff 0%, #eff6ff 100%);
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #1f2937;
  margin-bottom: 2rem;
  text-align: center;
}

.test-section {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1.5rem;
}

// Status Card
.status-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 2px solid;

  &.status-success {
    background-color: #ecfdf5;
    border-color: #10b981;
  }

  &.status-error {
    background-color: #fee2e2;
    border-color: #ef4444;
  }
}

.status-indicator {
  font-size: 3rem;
}

.status-text {
  font-size: 1.25rem;
}

// Info Card
.info-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  p {
    margin: 0.5rem 0;
    line-height: 1.8;
  }
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem;
  background-color: #f9fafb;
  border-radius: 0.5rem;
}

.info-label {
  font-weight: 600;
  color: #6b7280;
}

.info-value {
  font-weight: 500;
  color: #1f2937;
}

.role-badge {
  padding: 0.25rem 0.75rem;
  background-color: #10b981;
  color: white;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;

  &.role-admin {
    background-color: #8b5cf6;
  }
}

// Token Card
.token-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.token-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  strong {
    color: #1f2937;
  }
}

.token-value {
  padding: 0.75rem;
  background-color: #1f2937;
  color: #10b981;
  border-radius: 0.5rem;
  font-family: 'Courier New', monospace;
  font-size: 0.75rem;
  word-break: break-all;
  overflow-x: auto;
}

// Test Actions
.test-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;

  a {
    text-decoration: none;
  }
}
</style>