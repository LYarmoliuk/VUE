<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)

const features = [
  {
    icon: '🎰',
    title: 'Лотерея',
    description: 'Беріть участь у розіграшах та вигравайте призи!',
    route: 'lottery'
  },
  {
    icon: '👥',
    title: 'Користувачі',
    description: 'Переглядайте список учасників та їхні профілі',
    route: 'users'
  },
  {
    icon: '🏆',
    title: 'Переможці',
    description: 'Дізнайтесь хто виграв у наших розіграшах',
    route: 'lottery'
  },
  {
    icon: 'ℹ️',
    title: 'Про нас',
    description: 'Дізнайтесь більше про наш проект',
    route: 'about'
  }
]

const navigateTo = (routeName: string) => {
  router.push({ name: routeName })
}
</script>

<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          Ласкаво просимо до
          <span class="gradient-text">Lottery App</span>
        </h1>
        <p class="hero-description">
          Платформа для проведення лотерей та розіграшів призів.
          Беріть участь, вигравайте та отримуйте задоволення!
        </p>
        <div class="hero-actions">
          <BaseButton
            v-if="!isAuthenticated"
            variant="primary"
            size="lg"
            @click="router.push({ name: 'login' })"
          >
            Розпочати
          </BaseButton>
          <BaseButton
            v-else
            variant="primary"
            size="lg"
            @click="router.push({ name: 'lottery' })"
          >
            Перейти до лотереї
          </BaseButton>
          <BaseButton
            variant="outline"
            size="lg"
            @click="router.push({ name: 'about' })"
          >
            Дізнатись більше
          </BaseButton>
        </div>
      </div>
      <div class="hero-image">
        <div class="floating-emoji">🎰</div>
        <div class="floating-emoji delay-1">🎉</div>
        <div class="floating-emoji delay-2">🏆</div>
        <div class="floating-emoji delay-3">💰</div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <h2 class="section-title">Можливості</h2>
      <div class="features-grid">
        <div
          v-for="(feature, index) in features"
          :key="index"
          class="feature-card"
          @click="navigateTo(feature.route)"
        >
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-description">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-number">1000+</div>
          <div class="stat-label">Учасників</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">500+</div>
          <div class="stat-label">Розіграшів</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">100+</div>
          <div class="stat-label">Переможців</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">99%</div>
          <div class="stat-label">Задоволених</div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.home-view {
  min-height: calc(100vh - 70px);
  padding: 2rem 1rem;
}

// Hero Section
.hero {
  max-width: 1280px;
  margin: 0 auto 4rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  padding: 3rem 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
}

.hero-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.2;
  color: #1f2937;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
}

.gradient-text {
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: 1.25rem;
  color: #6b7280;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
}

.hero-image {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    height: 300px;
  }
}

.floating-emoji {
  position: absolute;
  font-size: 4rem;
  animation: float 3s ease-in-out infinite;

  &.delay-1 {
    animation-delay: 0.5s;
    top: 20%;
    right: 20%;
  }

  &.delay-2 {
    animation-delay: 1s;
    bottom: 20%;
    left: 20%;
  }

  &.delay-3 {
    animation-delay: 1.5s;
    top: 50%;
    right: 10%;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

// Features Section
.features {
  max-width: 1280px;
  margin: 0 auto 4rem;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 3rem;
  color: #1f2937;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  text-align: center;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  }
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.feature-description {
  color: #6b7280;
  line-height: 1.6;
}

// Stats Section
.stats {
  max-width: 1280px;
  margin: 0 auto;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  padding: 3rem;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(139, 92, 246, 0.3);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.stat-card {
  text-align: center;
  color: white;
}

.stat-number {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1.125rem;
  opacity: 0.9;
}
</style>