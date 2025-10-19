<script setup lang="ts">
import { computed } from 'vue'
import type { User } from '@/types/User'

// Пропси компонента
interface Props {
  user: User
}

const props = defineProps<Props>()

// Обчислювана властивість для класу картки залежно від віку
const cardColorClass = computed(() => {
  if (props.user.age < 25) {
    return 'card-young' // Зелений для молодих
  } else if (props.user.age < 40) {
    return 'card-adult' // Синій для дорослих
  } else {
    return 'card-senior' // Фіолетовий для старших
  }
})

// Переклад статі
const genderText = computed(() => {
  return props.user.gender === 'male' ? 'Чоловіча' : 'Жіноча'
})
</script>

<template>
  <div class="user-card" :class="cardColorClass">
    <div class="user-photo">
      <img :src="user.photo" :alt="`${user.firstName} ${user.lastName}`" />
    </div>
    
    <div class="user-info">
      <h3 class="user-name">{{ user.firstName }} {{ user.lastName }}</h3>
      <p class="user-position">{{ user.position }}</p>
      <p class="user-gender">Стать: {{ genderText }}</p>
      
      <!-- Директива v-if: показуємо вік тільки якщо більше 18 -->
      <p v-if="user.age > 18" class="user-age">Вік: {{ user.age }} років</p>
      
      <!-- Директива v-for: виводимо список хобі -->
      <div v-if="user.hobbies.length > 0" class="user-hobbies">
        <h4>Хобі:</h4>
        <ul>
          <li v-for="(hobby, index) in user.hobbies" :key="index">
            {{ hobby }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.user-card {
  border-radius: 12px;
  padding: 20px;
  margin: 15px 0;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  display: flex;
  gap: 20px;
  background: white;
}

.user-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

/* Умовне фарбування залежно від віку */
.card-young {
  border-left: 6px solid #4caf50;
  background: linear-gradient(to right, #f1f8f4, white);
}

.card-adult {
  border-left: 6px solid #2196f3;
  background: linear-gradient(to right, #e3f2fd, white);
}

.card-senior {
  border-left: 6px solid #9c27b0;
  background: linear-gradient(to right, #f3e5f5, white);
}

.user-photo {
  flex-shrink: 0;
}

.user-photo img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #f0f0f0;
}

.user-info {
  flex: 1;
}

.user-name {
  margin: 0 0 8px 0;
  color: #2c3e50;
  font-size: 24px;
  font-weight: 600;
}

.user-position {
  color: #7f8c8d;
  font-style: italic;
  margin: 4px 0;
  font-size: 16px;
}

.user-gender,
.user-age {
  color: #34495e;
  margin: 6px 0;
  font-size: 14px;
}

.user-hobbies {
  margin-top: 15px;
}

.user-hobbies h4 {
  margin: 0 0 10px 0;
  color: #2c3e50;
  font-size: 16px;
  font-weight: 600;
}

.user-hobbies ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.user-hobbies li {
  padding: 6px 14px;
  background: #ecf0f1;
  border-radius: 20px;
  font-size: 13px;
  color: #2c3e50;
  transition: background 0.2s;
}

.user-hobbies li:hover {
  background: #bdc3c7;
}

@media (max-width: 600px) {
  .user-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>