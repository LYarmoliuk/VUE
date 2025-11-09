<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { userRepository } from '@/repositories/UserRepository'
import type { User } from '@/models/User'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const route = useRoute()

const user = ref<User | null>(null)
const isLoading = ref(false)
const error = ref<string | null>(null)
const showDeleteModal = ref(false)
const showEditModal = ref(false)

// Отримати ID з параметрів маршруту
const userId = computed(() => Number(route.params.id))

// Завантажити дані користувача
const fetchUser = async () => {
  isLoading.value = true
  error.value = null

  try {
    user.value = await userRepository.getById(userId.value)
  } catch (err: any) {
    error.value = 'Користувача не знайдено'
    console.error('Error fetching user:', err)
  } finally {
    isLoading.value = false
  }
}

// Повернутися назад
const goBack = () => {
  router.push({ name: 'users' })
}

// Відкрити модальне вікно видалення
const openDeleteModal = () => {
  showDeleteModal.value = true
}

// Видалити користувача
const deleteUser = async () => {
  if (!user.value) return

  try {
    await userRepository.deleteUser(user.value.id)
    router.push({ name: 'users' })
  } catch (err) {
    console.error('Error deleting user:', err)
    alert('Помилка видалення користувача')
  }
}

// Форматування дати
const formatDate = (dateString?: string) => {
  if (!dateString) return 'Невідомо'
  return new Date(dateString).toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

onMounted(() => {
  fetchUser()
})
</script>

<template>
  <div class="user-detail-view">
    <div class="container">
      <!-- Back Button -->
      <div class="back-section">
        <BaseButton variant="outline" @click="goBack">
          ← Назад до списку
        </BaseButton>
      </div>

      <!-- Loading -->
      <div v-if="isLoading" class="loading-container">
        <div class="spinner"></div>
        <p>Завантаження...</p>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="error-container">
        <span class="error-icon">⚠️</span>
        <h2>{{ error }}</h2>
        <BaseButton variant="primary" @click="goBack">
          Повернутися до списку
        </BaseButton>
      </div>

      <!-- User Details -->
      <div v-else-if="user" class="user-detail-content">
        <!-- Profile Card -->
        <div class="profile-card">
          <div class="profile-header">
            <img
              :src="user.avatar"
              :alt="user.name"
              class="profile-avatar"
              @error="($event.target as HTMLImageElement).src = 'https://via.placeholder.com/200'"
            />
            <div class="profile-badge" :class="{ 'badge-admin': user.role === 'admin' }">
              {{ user.role === 'admin' ? '👑 Admin' : '👤 Customer' }}
            </div>
          </div>

          <div class="profile-info">
            <h1 class="profile-name">{{ user.name }}</h1>
            <p class="profile-email">{{ user.email }}</p>
            <p class="profile-id">ID: {{ user.id }}</p>
          </div>

          <div class="profile-actions">
            <BaseButton variant="primary" full-width @click="showEditModal = true">
              ✏️ Редагувати
            </BaseButton>
            <BaseButton variant="danger" full-width @click="openDeleteModal">
              🗑️ Видалити
            </BaseButton>
          </div>
        </div>

        <!-- Details Card -->
        <div class="details-card">
          <h2 class="details-title">Детальна інформація</h2>

          <div class="details-grid">
            <div class="detail-item">
              <span class="detail-label">Повне ім'я</span>
              <span class="detail-value">{{ user.name }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Email</span>
              <span class="detail-value">{{ user.email }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Роль</span>
              <span class="detail-value">
                <span class="role-badge" :class="{ 'role-admin': user.role === 'admin' }">
                  {{ user.role }}
                </span>
              </span>
            </div>

            <div class="detail-item">
              <span class="detail-label">ID користувача</span>
              <span class="detail-value">{{ user.id }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Дата створення</span>
              <span class="detail-value">{{ formatDate(user.creationAt) }}</span>
            </div>

            <div class="detail-item">
              <span class="detail-label">Остання зміна</span>
              <span class="detail-value">{{ formatDate(user.updatedAt) }}</span>
            </div>
          </div>

          <!-- Avatar Preview -->
          <div class="avatar-preview">
            <h3 class="avatar-preview-title">Аватар</h3>
            <img :src="user.avatar" :alt="user.name" class="avatar-preview-image" />
            <p class="avatar-url">{{ user.avatar }}</p>
          </div>
        </div>
      </div>

      <!-- Delete Modal -->
      <Transition name="modal">
        <div v-if="showDeleteModal" class="modal-overlay" @click="showDeleteModal = false">
          <div class="modal-content" @click.stop>
            <h3 class="modal-title">Підтвердження видалення</h3>
            <p class="modal-text">
              Ви впевнені, що хочете видалити користувача
              <strong>{{ user?.name }}</strong>?
              Цю дію неможливо скасувати.
            </p>
            <div class="modal-actions">
              <BaseButton variant="secondary" @click="showDeleteModal = false">
                Скасувати
              </BaseButton>
              <BaseButton variant="danger" @click="deleteUser">
                Видалити
              </BaseButton>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Edit Modal Placeholder -->
      <Transition name="modal">
        <div v-if="showEditModal" class="modal-overlay" @click="showEditModal = false">
          <div class="modal-content" @click.stop>
            <h3 class="modal-title">Редагування користувача</h3>
            <p class="modal-text">
              Функція редагування буде реалізована в наступних версіях
            </p>
            <div class="modal-actions">
              <BaseButton variant="primary" @click="showEditModal = false">
                Закрити
              </BaseButton>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped lang="scss">
.user-detail-view {
  min-height: calc(100vh - 70px);
  padding: 2rem 1rem;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
}

.back-section {
  margin-bottom: 2rem;
}

// Loading & Error
.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
  gap: 1rem;
  text-align: center;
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
  to { transform: rotate(360deg); }
}

.error-icon {
  font-size: 4rem;
}

// User Detail Content
.user-detail-content {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 2rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
}

// Profile Card
.profile-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  height: fit-content;
  position: sticky;
  top: 90px;
}

.profile-header {
  position: relative;
}

.profile-avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 5px solid #f3f4f6;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.profile-badge {
  position: absolute;
  bottom: 5px;
  right: 5px;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);

  &.badge-admin {
    background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  }
}

.profile-info {
  text-align: center;
}

.profile-name {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.profile-email {
  color: #6b7280;
  font-size: 1rem;
  margin-bottom: 0.25rem;
}

.profile-id {
  color: #9ca3af;
  font-size: 0.875rem;
}

.profile-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

// Details Card
.details-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.details-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1.5rem;
}

.details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.detail-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.detail-value {
  font-size: 1.125rem;
  color: #1f2937;
  font-weight: 500;
}

.role-badge {
  display: inline-block;
  padding: 0.375rem 0.875rem;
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

// Avatar Preview
.avatar-preview {
  border-top: 2px solid #e5e7eb;
  padding-top: 2rem;
}

.avatar-preview-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1rem;
}

.avatar-preview-image {
  width: 100%;
  max-width: 300px;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
}

.avatar-url {
  font-size: 0.875rem;
  color: #6b7280;
  word-break: break-all;
  background-color: #f3f4f6;
  padding: 0.75rem;
  border-radius: 0.5rem;
}

// Modal
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  max-width: 500px;
  width: 100%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
}

.modal-text {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
}

// Transitions
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>