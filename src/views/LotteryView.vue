<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { userRepository } from '@/repositories/UserRepository'
import type { User } from '@/models/User'
import BaseButton from '@/components/ui/BaseButton.vue'

const users = ref<User[]>([])
const winners = ref<User[]>([])
const isLoading = ref(false)
const isDrawing = ref(false)
const searchQuery = ref('')

// Computed: доступні для розіграшу
const availableUsers = computed(() => {
  const winnerIds = new Set(winners.value.map((w) => w.id))
  return users.value.filter((u) => !winnerIds.has(u.id))
})

// Computed: фільтровані користувачі
const filteredUsers = computed(() => {
  if (!searchQuery.value) return availableUsers.value

  const query = searchQuery.value.toLowerCase()
  return availableUsers.value.filter(
    (user) =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
  )
})

// Завантажити користувачів
const fetchUsers = async () => {
  isLoading.value = true

  try {
    users.value = await userRepository.getAll()
  } catch (err) {
    console.error('Error fetching users:', err)
  } finally {
    isLoading.value = false
  }
}

// Вибрати випадкового переможця
const drawWinner = async () => {
  if (availableUsers.value.length === 0 || winners.value.length >= 3) return

  isDrawing.value = true

  // Анімація вибору (випадкова затримка)
  await new Promise((resolve) => setTimeout(resolve, 2000))

  const randomIndex = Math.floor(Math.random() * availableUsers.value.length)
  const winner = availableUsers.value[randomIndex]

  if (winner) {
    winners.value.push(winner)
  }

  isDrawing.value = false
}

// Видалити переможця
const removeWinner = (winnerId: number) => {
  winners.value = winners.value.filter((w) => w.id !== winnerId)
}

// Очистити всіх переможців
const clearWinners = () => {
  winners.value = []
}

// Медалі для місць
const getMedal = (index: number) => {
  const medals = ['🥇', '🥈', '🥉']
  return medals[index] || '🏆'
}

onMounted(() => {
  fetchUsers()
})
</script>

<template>
  <div class="lottery-view">
    <div class="container">
      <div class="page-header">
        <h1 class="page-title">🎰 Лотерея</h1>
        <p class="page-description">Виберіть переможців серед учасників</p>
      </div>

      <div class="lottery-content">
        <!-- Winners Section -->
        <div class="winners-section">
          <div class="section-header">
            <h2 class="section-title">Переможці</h2>
            <div class="section-actions">
              <BaseButton
                variant="success"
                :disabled="winners.length >= 3 || availableUsers.length === 0 || isDrawing"
                :loading="isDrawing"
                @click="drawWinner"
              >
                {{ isDrawing ? 'Вибір...' : '🎲 Вибрати переможця' }}
              </BaseButton>
              <BaseButton
                v-if="winners.length > 0"
                variant="danger"
                size="sm"
                @click="clearWinners"
              >
                Очистити
              </BaseButton>
            </div>
          </div>

          <!-- Winners List -->
          <div v-if="winners.length > 0" class="winners-list">
            <TransitionGroup name="winner-list">
              <div
                v-for="(winner, index) in winners"
                :key="winner.id"
                class="winner-card"
              >
                <div class="winner-medal">{{ getMedal(index) }}</div>
                <img :src="winner.avatar" :alt="winner.name" class="winner-avatar" />
                <div class="winner-info">
                  <h3 class="winner-name">{{ winner.name }}</h3>
                  <p class="winner-email">{{ winner.email }}</p>
                  <span class="winner-position">Місце {{ index + 1 }}</span>
                </div>
                <button class="winner-remove" @click="removeWinner(winner.id)">
                  ✕
                </button>
              </div>
            </TransitionGroup>
          </div>

          <div v-else class="no-winners">
            <span class="no-winners-icon">🎰</span>
            <p>Переможців ще немає</p>
            <p class="no-winners-hint">Натисніть кнопку вище щоб вибрати переможця</p>
          </div>

          <!-- Stats -->
          <div class="stats-box">
            <div class="stat-item">
              <span class="stat-label">Всього учасників</span>
              <span class="stat-value">{{ users.length }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">Доступно</span>
              <span class="stat-value">{{ availableUsers.length }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">Переможців</span>
              <span class="stat-value">{{ winners.length }} / 3</span>
            </div>
          </div>
        </div>

        <!-- Participants Section -->
        <div class="participants-section">
          <div class="section-header">
            <h2 class="section-title">Учасники</h2>
            <BaseButton variant="outline" size="sm" @click="fetchUsers">
              🔄 Оновити
            </BaseButton>
          </div>

          <!-- Search -->
          <div class="search-box">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Пошук учасників..."
              class="search-input"
            />
            <span class="search-icon">🔍</span>
          </div>

          <!-- Loading -->
          <div v-if="isLoading" class="loading-box">
            <div class="spinner"></div>
            <p>Завантаження учасників...</p>
          </div>

          <!-- Participants List -->
          <div v-else-if="filteredUsers.length > 0" class="participants-list">
            <div
              v-for="user in filteredUsers"
              :key="user.id"
              class="participant-card"
            >
              <img :src="user.avatar" :alt="user.name" class="participant-avatar" />
              <div class="participant-info">
                <h4 class="participant-name">{{ user.name }}</h4>
                <p class="participant-email">{{ user.email }}</p>
              </div>
              <span
                class="participant-role"
                :class="{ 'role-admin': user.role === 'admin' }"
              >
                {{ user.role }}
              </span>
            </div>
          </div>

          <div v-else class="no-participants">
            <p>Учасників не знайдено</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.lottery-view {
  min-height: calc(100vh - 70px);
  padding: 2rem 1rem;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 3rem;
}

.page-title {
  font-size: 3rem;
  font-weight: 800;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.page-description {
  font-size: 1.25rem;
  color: #6b7280;
}

.lottery-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
}

// Section
.winners-section,
.participants-section {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.section-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
}

.section-actions {
  display: flex;
  gap: 0.5rem;
}

// Winners
.winners-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.winner-card {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  border: 2px solid #f59e0b;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
}

.winner-medal {
  font-size: 2.5rem;
}

.winner-avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.winner-info {
  flex: 1;
}

.winner-name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.winner-email {
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.winner-position {
  display: inline-block;
  background-color: #f59e0b;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.winner-remove {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #ef4444;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background-color: #dc2626;
    transform: scale(1.1);
  }
}

.no-winners {
  text-align: center;
  padding: 3rem 1rem;
  color: #9ca3af;
}

.no-winners-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
}

.no-winners-hint {
  font-size: 0.875rem;
  margin-top: 0.5rem;
}

// Stats
.stats-box {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  border-radius: 1rem;
}

.stat-item {
  text-align: center;
  color: white;
}

.stat-label {
  display: block;
  font-size: 0.875rem;
  opacity: 0.9;
  margin-bottom: 0.5rem;
}

.stat-value {
  display: block;
  font-size: 2rem;
  font-weight: 800;
}

// Search
.search-box {
  position: relative;
  margin-bottom: 1.5rem;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
  }
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.25rem;
}

// Participants
.participants-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 600px;
  overflow-y: auto;
}

.participant-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background-color: #f9fafb;
  border-radius: 0.75rem;
  transition: all 0.3s ease;

  &:hover {
    background-color: #f3f4f6;
    transform: translateX(5px);
  }
}

.participant-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid white;
}

.participant-info {
  flex: 1;
}

.participant-name {
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.participant-email {
  font-size: 0.875rem;
  color: #6b7280;
}

.participant-role {
  padding: 0.375rem 0.75rem;
  background-color: #10b981;
  color: white;
  border-radius: 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;

  &.role-admin {
    background-color: #8b5cf6;
  }
}

.loading-box,
.no-participants {
  text-align: center;
  padding: 3rem 1rem;
  color: #9ca3af;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f4f6;
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// Transitions
.winner-list-enter-active,
.winner-list-leave-active {
  transition: all 0.5s ease;
}

.winner-list-enter-from {
  opacity: 0;
  transform: translateY(-30px);
}

.winner-list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>