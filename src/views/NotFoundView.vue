<script setup lang="ts">
import { useRouter } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()

const goHome = () => {
  router.push({ name: 'home' })
}

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="not-found-view">
    <div class="not-found-content">
      <div class="error-animation">
        <div class="error-number">4</div>
        <div class="error-icon">😕</div>
        <div class="error-number">4</div>
      </div>

      <h1 class="error-title">Сторінку не знайдено</h1>
      <p class="error-description">
        На жаль, сторінка, яку ви шукаєте, не існує або була переміщена.
      </p>

      <div class="error-actions">
        <BaseButton variant="primary" size="lg" @click="goHome">
          🏠 На головну
        </BaseButton>
        <BaseButton variant="outline" size="lg" @click="goBack">
          ← Назад
        </BaseButton>
      </div>

      <div class="helpful-links">
        <p class="helpful-title">Корисні посилання:</p>
        <div class="links-grid">
          <router-link :to="{ name: 'home' }" class="helpful-link">
            🏠 Головна
          </router-link>
          <router-link :to="{ name: 'lottery' }" class="helpful-link">
            🎰 Лотерея
          </router-link>
          <router-link :to="{ name: 'users' }" class="helpful-link">
            👥 Користувачі
          </router-link>
          <router-link :to="{ name: 'about' }" class="helpful-link">
            ℹ️ Про нас
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.not-found-view {
  min-height: calc(100vh - 70px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
}

.not-found-content {
  max-width: 600px;
  text-align: center;
}

// Error Animation
.error-animation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.error-number {
  font-size: 8rem;
  font-weight: 800;
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: bounce 2s ease-in-out infinite;

  @media (max-width: 768px) {
    font-size: 5rem;
  }
}

.error-icon {
  font-size: 6rem;
  animation: rotate 3s ease-in-out infinite;

  @media (max-width: 768px) {
    font-size: 4rem;
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes rotate {
  0%, 100% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(-15deg);
  }
  75% {
    transform: rotate(15deg);
  }
}

// Text
.error-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 1.75rem;
  }
}

.error-description {
  font-size: 1.125rem;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 2rem;
}

// Actions
.error-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

// Helpful Links
.helpful-links {
  padding-top: 2rem;
  border-top: 2px solid #e5e7eb;
}

.helpful-title {
  font-size: 1rem;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 1rem;
}

.links-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
}

.helpful-link {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background-color: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  color: #1f2937;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background-color: #8b5cf6;
    border-color: #8b5cf6;
    color: white;
    transform: translateY(-2px);
  }
}
</style>