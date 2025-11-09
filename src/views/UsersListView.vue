<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { userRepository } from '@/repositories/UserRepository'
import type { User } from '@/models/User'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()

const users = ref<User[]>([])
const isLoading = ref(false)
const error = ref<string | null>(null)
const searchQuery = ref('')

// Computed: фільтровані користувачі
const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value

  const query = searchQuery.value.toLowerCase()
  return users.value.filter(
    (user) =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
  )
})

// Завантажити користувачів
const fetchUsers = async () => {
  isLoading.value = true
  error.value = null

  try {
    users.value = await userRepository.getAll()
  } catch (err: any) {
    error.value = 'Помилка завантаження користувачів'
    console.error('Error fetching users:', err)
  } finally {
    isLoading.value = false
  }
}

// Перехід до деталей користувача
const goToUserDetail = (userId: number) => {
  router.push({ name: 'user-detail', params: { id: userId } })
}

// Завантажити при монтуванні
onMounted(() => {
  fetchUsers()
})
</script>

<template>
  <div class="users-list-view">
    <div class="container">
      <!-- Header -->
      <div class="page-header">
        <div>
          <h1 class="page-title">Користувачі</h1>
          <p class="page-description">Список всіх зареєстрованих користувачів</p>
        </div>
        <BaseButton variant="primary" @click="fetchUsers">
          🔄 Оновити
        </BaseButton>
      </div>

      <!-- Search -->
      <div class="search-section">
        <div class="search-wrapper">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Пошук за ім'ям або email..."
            class="search-input"
          />
          <span class="search-icon">🔍</span>
        </div>
        <div class="results-count">
          Знайдено: <strong>{{ filteredUsers.length }}</strong> з {{ users.length }}
        </div>
      </div>

      <!-- Loading -->
      <div v-if="isLoading" class="loading-container">
        <div class="spinner"></div>
        <p>Завантаження користувачів...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="error-container">
        <span class="error-icon">⚠️</span>
        <p>{{ error }}</p>
        <BaseButton variant="primary" @click="fetchUsers">
          Спробувати ще раз
        </BaseButton>
      </div>

      <!-- Users Grid -->
      <div v-else-if="filteredUsers.length > 0" class="users-grid">
        <div
          v-for="user in filteredUsers"
          :key="user.id"
          class="user-card"
          @click="goToUserDetail(user.id)"
        >
          <!-- Avatar -->
          <div class="user-avatar-wrapper">
            <img
              :src="user.avatar"
              :alt="user.name"
              class="user-avatar"
              @error="($event.target as HTMLImageElement).src = 'https://via.placeholder.com/150'"
            />
            <span
              class="user-role-badge"
              :class="{ 'badge-admin': user.role === 'admin' }"
            >
              {{ user.role }}
            </span>
          </div>

          <!-- Info -->
          <div class="user-info">
            <h3 class="user-name">{{ user.name }}</h3>
            <p class="user-email">{{ user.email }}</p>
          </div>

          <!-- Action -->
          <div class="user-action">
            <BaseButton variant="outline" size="sm">
              Переглянути →
            </BaseButton>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-else class="no-results">
        <span class="no-results-icon">😕</span>
        <p>Користувачів не знайдено</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.users-list-view {
  min-height: calc(100vh - 70px);
  padding: 2rem 1rem;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
}

// Page Header
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.page-description {
  color: #6b7280;
  font-size: 1.125rem;
}

// Search Section
.search-section {
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.search-wrapper {
  position: relative;
  flex: 1;
  min-width: 250px;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
  }
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.25rem;
}

.results-count {
  color: #6b7280;
  font-size: 0.875rem;
  white-space: nowrap;
}

// Loading
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
  gap: 1rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f4f6;
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// Error
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
  gap: 1rem;
  text-align: center;
}

.error-icon {
  font-size: 3rem;
}

// Users Grid
.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.user-card {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }
}

.user-avatar-wrapper {
  position: relative;
  width: fit-content;
  margin: 0 auto;
}

.user-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #f3f4f6;
}

.user-role-badge {
  position: absolute;
  bottom: 0;
  right: 0;
  background-color: #10b981;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;

  &.badge-admin {
    background-color: #8b5cf6;
  }
}

.user-info {
  text-align: center;
}

.user-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.user-email {
  color: #6b7280;
  font-size: 0.875rem;
}

.user-action {
  margin-top: auto;
}

// No Results
.no-results {
  text-align: center;
  padding: 4rem 1rem;
}

.no-results-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
}
</style>