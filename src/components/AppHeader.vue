<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppNavigation from './AppNavigation.vue'

const router = useRouter()
const authStore = useAuthStore()

// Computed properties
const isAuthenticated = computed(() => authStore.isAuthenticated)
const userName = computed(() => authStore.userName)
const userAvatar = computed(() => authStore.user?.avatar)

// Обробник виходу
const handleLogout = async () => {
  await authStore.logout()
  router.push({ name: 'login' })
}

// Перехід на головну
const goToHome = () => {
  router.push({ name: 'home' })
}
</script>

<template>
  <header class="header">
    <div class="header-container">
      <!-- Logo -->
      <div class="header-logo" @click="goToHome">
        <span class="logo-icon">🎰</span>
        <span class="logo-text">Lottery App</span>
      </div>

      <!-- Navigation -->
      <AppNavigation />

      <!-- User Info & Auth -->
      <div class="header-actions">
        <div v-if="isAuthenticated" class="user-info">
          <!-- Avatar -->
          <img
            v-if="userAvatar"
            :src="userAvatar"
            :alt="userName"
            class="user-avatar"
          />
          <div v-else class="user-avatar-placeholder">
            {{ userName.charAt(0).toUpperCase() }}
          </div>

          <!-- User Name -->
          <span class="user-name">{{ userName }}</span>

          <!-- Logout Button -->
          <button @click="handleLogout" class="btn btn-logout">
            Вийти
          </button>
        </div>

        <div v-else class="auth-actions">
          <router-link :to="{ name: 'login' }" class="btn btn-primary">
            Увійти
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.header {
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 2px solid #e5e7eb;
}

.header-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

// Logo
.header-logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
}

.logo-icon {
  font-size: 2rem;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: #8b5cf6;
  white-space: nowrap;
}

// Actions
.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

// User Info
.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #8b5cf6;
}

.user-avatar-placeholder {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.25rem;
}

.user-name {
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
}

.btn-logout {
  background-color: #ef4444;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #dc2626;
    transform: translateY(-1px);
  }
}

// Responsive
@media (max-width: 768px) {
  .header-container {
    padding: 0.75rem 1rem;
    gap: 1rem;
  }

  .logo-text {
    display: none;
  }

  .user-name {
    display: none;
  }
}
</style>