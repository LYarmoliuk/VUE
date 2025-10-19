<script setup lang="ts">
import { ref, computed } from 'vue'
import UserCard from './components/UserCard.vue'
import type { User } from './types/User'

type GenderFilter = 'all' | 'male' | 'female'

const currentFilter = ref<GenderFilter>('all')

const users = ref<User[]>([
  {
    id: 1,
    firstName: 'Іван',
    lastName: 'Петренко',
    gender: 'male',
    age: 25,
    position: 'Frontend Developer',
    photo: 'https://randomuser.me/api/portraits/men/1.jpg',
    hobbies: ['Програмування', 'Футбол', 'Читання']
  },
  {
    id: 2,
    firstName: 'Марія',
    lastName: 'Коваленко',
    gender: 'female',
    age: 30,
    position: 'UX Designer',
    photo: 'https://randomuser.me/api/portraits/women/2.jpg',
    hobbies: ['Дизайн', 'Малювання', 'Йога']
  },
  {
    id: 3,
    firstName: 'Олександр',
    lastName: 'Сидоренко',
    gender: 'male',
    age: 17,
    position: 'Junior Developer',
    photo: 'https://randomuser.me/api/portraits/men/3.jpg',
    hobbies: ['Gaming', 'Музика', 'Скейтбординг']
  },
  {
    id: 4,
    firstName: 'Олена',
    lastName: 'Шевченко',
    gender: 'female',
    age: 28,
    position: 'Product Manager',
    photo: 'https://randomuser.me/api/portraits/women/4.jpg',
    hobbies: ['Подорожі', 'Фотографія', 'Кулінарія']
  },
  {
    id: 5,
    firstName: 'Дмитро',
    lastName: 'Мельник',
    gender: 'male',
    age: 35,
    position: 'Backend Developer',
    photo: 'https://randomuser.me/api/portraits/men/5.jpg',
    hobbies: ['Шахи', 'Плавання', 'Гітара']
  },
  {
    id: 6,
    firstName: 'Анна',
    lastName: 'Бойко',
    gender: 'female',
    age: 22,
    position: 'Marketing Specialist',
    photo: 'https://randomuser.me/api/portraits/women/6.jpg',
    hobbies: ['SMM', 'Танці', 'Фітнес']
  },
  {
    id: 7,
    firstName: 'Андрій',
    lastName: 'Ткаченко',
    gender: 'male',
    age: 42,
    position: 'Team Lead',
    photo: 'https://randomuser.me/api/portraits/men/7.jpg',
    hobbies: ['Менторство', 'Риболовля', 'Бадмінтон']
  },
  {
    id: 8,
    firstName: 'Катерина',
    lastName: 'Волошина',
    gender: 'female',
    age: 26,
    position: 'QA Engineer',
    photo: 'https://randomuser.me/api/portraits/women/8.jpg',
    hobbies: ['Тестування', 'Кіно', 'Велоспорт']
  },
  {
    id: 9,
    firstName: 'Сергій',
    lastName: 'Лисенко',
    gender: 'male',
    age: 31,
    position: 'DevOps Engineer',
    photo: 'https://randomuser.me/api/portraits/men/9.jpg',
    hobbies: ['Автоматизація', 'Туризм', 'Фотографія']
  },
  {
    id: 10,
    firstName: 'Юлія',
    lastName: 'Кравченко',
    gender: 'female',
    age: 29,
    position: 'Data Analyst',
    photo: 'https://randomuser.me/api/portraits/women/10.jpg',
    hobbies: ['Аналітика', 'Книги', 'Теніс']
  }
])

const filteredUsers = computed<User[]>(() => {
  if (currentFilter.value === 'all') {
    return users.value
  }
  return users.value.filter((user) => user.gender === currentFilter.value)
})

const setFilter = (filter: GenderFilter): void => {
  currentFilter.value = filter
}
</script>

<template>
  <div id="app">
    <header class="app-header">
      <h1>Список користувачів</h1>
      <p class="subtitle">Лабораторна робота №5 - Vue.js компоненти</p>
    </header>

    <div class="controls">
      <div class="toolbar">
        <button
          class="filter-btn"
          :class="{ active: currentFilter === 'all' }"
          @click="setFilter('all')"
        >
          Всі користувачі
        </button>
        <button
          class="filter-btn"
          :class="{ active: currentFilter === 'male' }"
          @click="setFilter('male')"
        >
          👨 Чоловіки
        </button>
        <button
          class="filter-btn"
          :class="{ active: currentFilter === 'female' }"
          @click="setFilter('female')"
        >
          👩 Жінки
        </button>
      </div>

      <div class="users-count">
        Знайдено користувачів: <strong>{{ filteredUsers.length }}</strong>
      </div>
    </div>

    <div v-if="filteredUsers.length === 0" class="empty-state">
      <div class="empty-icon">🔍</div>
      <h2>Список користувачів пустий</h2>
      <p>Спробуйте змінити фільтр</p>
    </div>

    <div v-else class="users-list">
      <UserCard v-for="user in filteredUsers" :key="user.id" :user="user" />
    </div>
  </div>
</template>

<style>
body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow-x: hidden;
}
</style>

<style scoped>
#app {
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 40px 50px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

/* ✅ Тепер на всю ширину */
.app-header {  
  text-align: center;
  margin-bottom: 20px;
  padding: 50px 40px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  width: 105%;
  max-width: none;
}

.app-header h1 {
  color: #2c3e50;
  font-size: 48px;
  margin-bottom: 15px;
  font-weight: 700;
}

.subtitle {
  color: #7f8c8d;
  font-size: 20px;
}

/* ✅ Також розтягнуто */
.controls {
  background: white;
  border-radius: 20px;
  padding: 30px;
  margin-bottom: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  width: 105%;
  max-width: none;
}

.toolbar {
  display: flex;
  gap: 20px;
  margin-bottom: 25px;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-btn {
  padding: 16px 36px;
  border: 2px solid #e0e0e0;
  background: white;
  color: #2c3e50;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  background: #f8f9fa;
  border-color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.filter-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: transparent;
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
}

.users-count {
  text-align: center;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  color: #2c3e50;
  font-size: 20px;
}

.users-count strong {
  color: #667eea;
  font-size: 28px;
  font-weight: 800;
}

/* ✅ 3 в рядок, адаптивно */
.users-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(400px, 1fr));
  gap: 20px;
}

/* ✅ Якщо немає користувачів */
.empty-state {
  text-align: center;
  padding: 120px 40px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.empty-icon {
  font-size: 100px;
  margin-bottom: 30px;
}

.empty-state h2 {
  color: #2c3e50;
  font-size: 36px;
  margin-bottom: 20px;
  font-weight: 700;
}

.empty-state p {
  color: #7f8c8d;
  font-size: 20px;
}

/* ✅ Адаптивність */
@media (max-width: 1400px) {
  .users-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 1024px) {
  #app {
    padding: 30px;
  }

  .users-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  #app {
    padding: 20px;
  }

  .app-header h1 {
    font-size: 32px;
  }

  .filter-btn {
    padding: 12px 24px;
    font-size: 16px;
  }
}
</style>
