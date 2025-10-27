<script setup lang="ts">
import { ref, computed } from 'vue'

interface Participant {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  birthDate: string
}

interface FormErrors {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  birthDate?: string
}

// Reactive state
const participants = ref<Participant[]>([])
const winners = ref<Participant[]>([])
const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  birthDate: ''
})
const errors = ref<FormErrors>({})
const touched = ref<Record<string, boolean>>({})

// Email regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Phone regex (Ukrainian format)
const phoneRegex = /^(\+380|380|0)\d{9}$/

// Computed properties
const isFormValid = computed(() => {
  return (
    formData.value.firstName.trim() !== '' &&
    formData.value.lastName.trim() !== '' &&
    formData.value.email.trim() !== '' &&
    formData.value.phone.trim() !== '' &&
    formData.value.birthDate !== '' &&
    Object.keys(errors.value).length === 0
  )
})

const isNewWinnerDisabled = computed(() => {
  return winners.value.length >= 3 || participants.value.length === 0
})

const availableParticipants = computed(() => {
  const winnerIds = new Set(winners.value.map(w => w.id))
  return participants.value.filter(p => !winnerIds.has(p.id))
})

// Validation functions
const validateField = (field: keyof typeof formData.value) => {
  const value = formData.value[field]
  
  switch (field) {
    case 'firstName':
    case 'lastName':
      if (!value.trim()) {
        errors.value[field] = 'Це поле є обов\'язковим'
      } else {
        delete errors.value[field]
      }
      break
    
    case 'email':
      if (!value.trim()) {
        errors.value.email = 'Це поле є обов\'язковим'
      } else if (!emailRegex.test(value)) {
        errors.value.email = 'Невірний формат електронної пошти'
      } else {
        delete errors.value.email
      }
      break
    
    case 'phone':
      if (!value.trim()) {
        errors.value.phone = 'Це поле є обов\'язковим'
      } else if (!phoneRegex.test(value)) {
        errors.value.phone = 'Невірний формат телефону (наприклад: +380XXXXXXXXX)'
      } else {
        delete errors.value.phone
      }
      break
    
    case 'birthDate':
      if (!value) {
        errors.value.birthDate = 'Це поле є обов\'язковим'
      } else {
        const selectedDate = new Date(value)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        
        if (selectedDate > today) {
          errors.value.birthDate = 'Дата народження не може бути у майбутньому'
        } else {
          delete errors.value.birthDate
        }
      }
      break
  }
}

// Event handlers
const handleInput = (field: keyof typeof formData.value) => {
  if (touched.value[field]) {
    validateField(field)
  }
}

const handleBlur = (field: keyof typeof formData.value) => {
  touched.value[field] = true
  validateField(field)
}

const validateAllFields = () => {
  const fields: (keyof typeof formData.value)[] = [
    'firstName',
    'lastName',
    'email',
    'phone',
    'birthDate'
  ]
  
  fields.forEach(field => {
    touched.value[field] = true
    validateField(field)
  })
}

const saveParticipant = () => {
  validateAllFields()
  
  if (!isFormValid.value) {
    return
  }
  
  const newParticipant: Participant = {
    id: Date.now().toString(),
    firstName: formData.value.firstName.trim(),
    lastName: formData.value.lastName.trim(),
    email: formData.value.email.trim(),
    phone: formData.value.phone.trim(),
    birthDate: formData.value.birthDate
  }
  
  participants.value.push(newParticipant)
  
  // Clear form without triggering validation
  formData.value = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    birthDate: ''
  }
  touched.value = {}
  errors.value = {}
}

const selectNewWinner = () => {
  if (isNewWinnerDisabled.value) return
  
  const available = availableParticipants.value
  if (available.length === 0) return
  
  const randomIndex = Math.floor(Math.random() * available.length)
  const winner = available[randomIndex]!
  
  winners.value.push(winner)
}

const removeWinner = (winnerId: string) => {
  winners.value = winners.value.filter(w => w.id !== winnerId)
}

const removeParticipant = (participantId: string) => {
  participants.value = participants.value.filter(p => p.id !== participantId)
  winners.value = winners.value.filter(w => w.id !== participantId)
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8 px-4">
    <div class="max-w-7xl mx-auto">
      <h1 class="text-4xl font-bold text-center text-purple-900 mb-8">
        Лотерея
      </h1>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- Winners Block -->
        <div class="bg-white rounded-lg shadow-lg p-6 card-shadow">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-2xl font-bold text-gray-800"> Переможці</h2>
            <button
              @click="selectNewWinner"
              :disabled="isNewWinnerDisabled"
              :class="[
                'px-4 py-2 rounded-lg font-semibold transition-all',
                isNewWinnerDisabled
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-green-500 text-white hover:bg-green-600 active:scale-95'
              ]"
            >
              New Winner
            </button>
          </div>
          
          <div v-if="winners.length === 0" class="text-center py-12 text-gray-400">
            <p class="text-lg">Переможців ще немає</p>
            <p class="text-sm mt-2">Натисніть "New Winner" щоб обрати переможця</p>
          </div>
          
          <div v-else class="space-y-3">
            <div
              v-for="(winner, index) in winners"
              :key="winner.id"
              class="bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-400 rounded-lg p-4 flex items-center justify-between"
            >
              <div class="flex items-center gap-3">
                <span class="text-2xl">{{ index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉' }}</span>
                <div>
                  <p class="font-bold text-gray-800">
                    {{ winner.firstName }} {{ winner.lastName }}
                  </p>
                  <p class="text-sm text-gray-600">{{ winner.email }}</p>
                </div>
              </div>
              <button
                @click="removeWinner(winner.id)"
                class="text-red-500 hover:text-red-700 font-bold text-xl"
                title="Видалити переможця"
              >
                ×
              </button>
            </div>
          </div>
        </div>
        
        <!-- Registration Form Block -->
        <div class="bg-white rounded-lg shadow-lg p-6">
          <h2 class="text-2xl font-bold text-gray-800 mb-4"> Реєстрація учасника</h2>
          
          <form @submit.prevent="saveParticipant" class="space-y-4">
            <!-- First Name -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Ім'я *
              </label>
              <input
                v-model="formData.firstName"
                @input="handleInput('firstName')"
                @blur="handleBlur('firstName')"
                type="text"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="{ 'border-red-500': touched.firstName && errors.firstName }"
              />
              <p v-if="touched.firstName && errors.firstName" class="text-red-500 text-xs mt-1">
                {{ errors.firstName }}
              </p>
            </div>
            
            <!-- Last Name -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Прізвище *
              </label>
              <input
                v-model="formData.lastName"
                @input="handleInput('lastName')"
                @blur="handleBlur('lastName')"
                type="text"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="{ 'border-red-500': touched.lastName && errors.lastName }"
              />
              <p v-if="touched.lastName && errors.lastName" class="text-red-500 text-xs mt-1">
                {{ errors.lastName }}
              </p>
            </div>
            
            <!-- Email -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                v-model="formData.email"
                @input="handleInput('email')"
                @blur="handleBlur('email')"
                type="email"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="{ 'border-red-500': touched.email && errors.email }"
              />
              <p v-if="touched.email && errors.email" class="text-red-500 text-xs mt-1">
                {{ errors.email }}
              </p>
            </div>
            
            <!-- Phone -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Телефон *
              </label>
              <input
                v-model="formData.phone"
                @input="handleInput('phone')"
                @blur="handleBlur('phone')"
                type="tel"
                placeholder="+380XXXXXXXXX"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="{ 'border-red-500': touched.phone && errors.phone }"
              />
              <p v-if="touched.phone && errors.phone" class="text-red-500 text-xs mt-1">
                {{ errors.phone }}
              </p>
            </div>
            
            <!-- Birth Date -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Дата народження *
              </label>
              <input
                v-model="formData.birthDate"
                @input="handleInput('birthDate')"
                @blur="handleBlur('birthDate')"
                type="date"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                :class="{ 'border-red-500': touched.birthDate && errors.birthDate }"
              />
              <p v-if="touched.birthDate && errors.birthDate" class="text-red-500 text-xs mt-1">
                {{ errors.birthDate }}
              </p>
            </div>
            
            <button
              type="submit"
              class="w-full bg-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors active:scale-95"
            >
              Save
            </button>
          </form>
        </div>
      </div>
      
      <!-- Participants Table Block -->
      <div class="bg-white rounded-lg shadow-lg p-6">
        <h2 class="text-2xl font-bold text-gray-800 mb-4"> Список учасників</h2>
        
        <div v-if="participants.length === 0" class="text-center py-12 text-gray-400">
          <p class="text-lg">Учасників ще немає</p>
          <p class="text-sm mt-2">Зареєструйте першого учасника</p>
        </div>
        
        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ім'я
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Прізвище
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Телефон
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Дата народження
                </th>
                <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Дії
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr
                v-for="participant in participants"
                :key="participant.id"
                :class="{ 'bg-yellow-50': winners.some(w => w.id === participant.id) }"
              >
                <td class="px-4 py-3 whitespace-nowrap">
                  <div class="flex items-center">
                    <span v-if="winners.some(w => w.id === participant.id)" class="mr-2"></span>
                    {{ participant.firstName }}
                  </div>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">{{ participant.lastName }}</td>
                <td class="px-4 py-3 whitespace-nowrap">{{ participant.email }}</td>
                <td class="px-4 py-3 whitespace-nowrap">{{ participant.phone }}</td>
                <td class="px-4 py-3 whitespace-nowrap">{{ participant.birthDate }}</td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <button
                    @click="removeParticipant(participant.id)"
                    class="text-red-600 hover:text-red-800 font-semibold"
                  >
                    Видалити
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Анімація для нових елементів */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateX(-20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

/* Анімація для кнопок */
button {
  transition: all 0.2s ease;
}

button:active:not(:disabled) {
  transform: scale(0.95);
}

/* Стилі для таблиці */
table {
  border-collapse: separate;
  border-spacing: 0;
}

tbody tr {
  transition: background-color 0.2s ease;
}

tbody tr:hover {
  background-color: rgba(139, 92, 246, 0.05);
}

/* Стилі для форми */
input {
  transition: all 0.2s ease;
}

input:focus {
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

/* Анімація для переможців */
@keyframes winnerPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
}

.winner-card {
  animation: winnerPulse 2s ease-in-out infinite;
}

/* Стилі для disabled кнопки */
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Градієнт для фону */
.gradient-bg {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Тінь для карток */
.card-shadow {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.card-shadow:hover {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
</style>