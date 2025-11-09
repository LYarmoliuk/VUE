<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const features = [
  {
    icon: '🎯',
    title: 'Vue 3 Composition API',
    description: 'Використання сучасного Composition API для кращої організації коду'
  },
  {
    icon: '🔐',
    title: 'JWT Авторизація',
    description: 'Безпечна авторизація з використанням JWT токенів'
  },
  {
    icon: '🗂️',
    title: 'Repository Pattern',
    description: 'Відокремлення бізнес-логіки від роботи з API'
  },
  {
    icon: '✅',
    title: 'VeeValidate',
    description: 'Валідація форм з використанням VeeValidate та Yup'
  },
  {
    icon: '🎨',
    title: 'SCSS Styling',
    description: 'Сучасні стилі з використанням SCSS препроцесора'
  },
  {
    icon: '🚀',
    title: 'Vue Router',
    description: 'Маршрутизація з Navigation Guards та динамічними роутами'
  }
]

const technologies = [
  { name: 'Vue 3', icon: '💚' },
  { name: 'TypeScript', icon: '💙' },
  { name: 'Vite', icon: '⚡' },
  { name: 'Pinia', icon: '🍍' },
  { name: 'Vue Router', icon: '🛣️' },
  { name: 'VeeValidate', icon: '✅' },
  { name: 'Axios', icon: '🌐' },
  { name: 'SCSS', icon: '🎨' }
]
</script>

<template>
  <div class="about-view">
    <div class="container">
      <!-- Hero Section -->
      <section class="hero-section">
        <h1 class="hero-title">
          Про проект <span class="gradient-text">Lottery App</span>
        </h1>
        <p class="hero-description">
          Лабораторна робота №8 - сучасний веб-додаток для проведення лотерей,
          побудований з використанням Vue 3, TypeScript та найкращих практик розробки.
        </p>
      </section>

      <!-- Features Grid -->
      <section class="features-section">
        <h2 class="section-title">Основні можливості</h2>
        <div class="features-grid">
          <div v-for="(feature, index) in features" :key="index" class="feature-card">
            <div class="feature-icon">{{ feature.icon }}</div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </div>
        </div>
      </section>

      <!-- Technologies -->
      <section class="technologies-section">
        <h2 class="section-title">Використані технології</h2>
        <div class="technologies-grid">
          <div v-for="tech in technologies" :key="tech.name" class="tech-card">
            <span class="tech-icon">{{ tech.icon }}</span>
            <span class="tech-name">{{ tech.name }}</span>
          </div>
        </div>
      </section>

      <!-- Architecture -->
      <section class="architecture-section">
        <h2 class="section-title">Архітектура проекту</h2>
        <div class="architecture-content">
          <div class="architecture-item">
            <h3 class="architecture-title">📁 Repository Pattern</h3>
            <p class="architecture-description">
              Використання Repository Pattern для відокремлення логіки роботи з даними.
              BaseRepository надає базові CRUD операції, які успадковують специфічні
              репозиторії (UserRepository, AuthRepository).
            </p>
          </div>

          <div class="architecture-item">
            <h3 class="architecture-title">🗃️ Pinia Store</h3>
            <p class="architecture-description">
              Централізоване управління станом додатку з використанням Pinia.
              Store для авторизації зберігає інформацію про користувача та токени.
            </p>
          </div>

          <div class="architecture-item">
            <h3 class="architecture-title">🛣️ Vue Router</h3>
            <p class="architecture-description">
              Маршрутизація з Navigation Guards для захисту роутів, динамічні параметри
              для деталей користувачів, lazy loading для оптимізації.
            </p>
          </div>

          <div class="architecture-item">
            <h3 class="architecture-title">🎯 TypeScript</h3>
            <p class="architecture-description">
              Повна типізація проекту для кращої підтримки розробки, виявлення помилок
              на етапі компіляції та покращеної автодоповнення в IDE.
            </p>
          </div>
        </div>
      </section>

      <!-- API Info -->
      <section class="api-section">
        <h2 class="section-title">API інформація</h2>
        <div class="api-card">
          <div class="api-header">
            <h3 class="api-title">Platzi Fake Store API</h3>
            <a
              href="https://fakeapi.platzi.com"
              target="_blank"
              class="api-link"
            >
              Документація →
            </a>
          </div>
          <p class="api-description">
            Проект використовує Platzi Fake Store API для отримання даних про користувачів,
            авторизації та інших операцій. API надає повний CRUD функціонал та JWT
            авторизацію.
          </p>
          <div class="api-endpoints">
            <div class="endpoint-item">
              <span class="endpoint-method">GET</span>
              <span class="endpoint-path">/api/v1/users</span>
            </div>
            <div class="endpoint-item">
              <span class="endpoint-method">POST</span>
              <span class="endpoint-path">/api/v1/auth/login</span>
            </div>
            <div class="endpoint-item">
              <span class="endpoint-method">GET</span>
              <span class="endpoint-path">/api/v1/auth/profile</span>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <h2 class="cta-title">Готові спробувати?</h2>
        <p class="cta-description">
          Авторизуйтесь та спробуйте всі можливості додатку
        </p>
        <div class="cta-actions">
          <BaseButton variant="primary" size="lg" @click="router.push({ name: 'login' })">
            Увійти в систему
          </BaseButton>
          <BaseButton variant="outline" size="lg" @click="router.push({ name: 'lottery' })">
            Перейти до лотереї
          </BaseButton>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped lang="scss">
.about-view {
  min-height: calc(100vh - 70px);
  padding: 2rem 1rem;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

// Hero Section
.hero-section {
  text-align: center;
  margin-bottom: 4rem;
  padding: 3rem 0;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  color: #1f2937;
  margin-bottom: 1rem;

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
  max-width: 800px;
  margin: 0 auto;
}

// Section
.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  text-align: center;
  margin-bottom: 2rem;
}

// Features
.features-section {
  margin-bottom: 4rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
  }
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.75rem;
}

.feature-description {
  color: #6b7280;
  line-height: 1.6;
}

// Technologies
.technologies-section {
  margin-bottom: 4rem;
}

.technologies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.tech-card {
  background: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
}

.tech-icon {
  font-size: 2.5rem;
}

.tech-name {
  font-weight: 600;
  color: #1f2937;
}

// Architecture
.architecture-section {
  margin-bottom: 4rem;
}

.architecture-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.architecture-item {
  background: white;
  padding: 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.architecture-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.75rem;
}

.architecture-description {
  color: #6b7280;
  line-height: 1.6;
  font-size: 0.95rem;
}

// API Section
.api-section {
  margin-bottom: 4rem;
}

.api-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.api-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.api-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
}

.api-link {
  color: #8b5cf6;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #7c3aed;
  }
}

.api-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.api-endpoints {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.endpoint-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  background-color: #f9fafb;
  border-radius: 0.5rem;
}

.endpoint-method {
  padding: 0.25rem 0.75rem;
  background-color: #10b981;
  color: white;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 600;
}

.endpoint-path {
  font-family: 'Courier New', monospace;
  color: #1f2937;
  font-size: 0.875rem;
}

// CTA Section
.cta-section {
  text-align: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  border-radius: 1rem;
  color: white;
}

.cta-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.cta-description {
  font-size: 1.25rem;
  opacity: 0.95;
  margin-bottom: 2rem;
}

.cta-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}
</style>