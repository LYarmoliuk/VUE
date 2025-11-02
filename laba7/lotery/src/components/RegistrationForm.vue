<script setup lang="ts">
import { ref, computed } from 'vue'
import type { FormData, FormErrors } from '@/types/participant'
import BaseInput from './ui/BaseInput.vue'
import BaseButton from './ui/BaseButton.vue'

const emit = defineEmits<{
  'save-participant': [data: FormData]
}>()

const formData = ref<FormData>({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  birthDate: ''
})

const errors = ref<FormErrors>({})
const touched = ref<Record<string, boolean>>({})

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRegex = /^(\+380|380|0)\d{9}$/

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

const validateField = (field: keyof FormData) => {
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

const handleInput = (field: keyof FormData) => {
  if (touched.value[field]) {
    validateField(field)
  }
}

const handleBlur = (field: keyof FormData) => {
  touched.value[field] = true
  validateField(field)
}

const validateAllFields = () => {
  const fields: (keyof FormData)[] = ['firstName', 'lastName', 'email', 'phone', 'birthDate']
  fields.forEach(field => {
    touched.value[field] = true
    validateField(field)
  })
}

const handleSubmit = () => {
  validateAllFields()

  if (!isFormValid.value) {
    return
  }

  emit('save-participant', { ...formData.value })
  resetForm()
}

const resetForm = () => {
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

// Обробник Enter
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter') {
    handleSubmit()
  }
}

defineExpose({
  resetForm
})
</script>

<template>
  <div class="bg-white rounded-lg shadow-lg p-6">
    <h2 class="text-2xl font-bold text-gray-800 mb-4"> Реєстрація учасника</h2>

    <form @submit.prevent="handleSubmit" @keydown="handleKeydown" class="space-y-4">
      <BaseInput
        v-model="formData.firstName"
        label="Ім'я"
        required
        :error="touched.firstName ? errors.firstName : ''"
        @blur="handleBlur('firstName')"
        @update:model-value="handleInput('firstName')"
      />

      <BaseInput
        v-model="formData.lastName"
        label="Прізвище"
        required
        :error="touched.lastName ? errors.lastName : ''"
        @blur="handleBlur('lastName')"
        @update:model-value="handleInput('lastName')"
      />

      <BaseInput
        v-model="formData.email"
        label="Email"
        type="email"
        required
        :error="touched.email ? errors.email : ''"
        @blur="handleBlur('email')"
        @update:model-value="handleInput('email')"
      />

      <BaseInput
        v-model="formData.phone"
        label="Телефон"
        type="tel"
        placeholder="+380XXXXXXXXX"
        required
        :error="touched.phone ? errors.phone : ''"
        @blur="handleBlur('phone')"
        @update:model-value="handleInput('phone')"
      />

      <BaseInput
        v-model="formData.birthDate"
        label="Дата народження"
        type="date"
        required
        :error="touched.birthDate ? errors.birthDate : ''"
        @blur="handleBlur('birthDate')"
        @update:model-value="handleInput('birthDate')"
      />

      <BaseButton type="submit" variant="primary" full-width>
        Save
      </BaseButton>
    </form>
  </div>
</template>