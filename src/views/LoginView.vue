<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const isLoading = ref(false)
const errorMessage = ref('')

const schema = yup.object({
  email: yup.string().required('Email є обов\'язковим').email('Невірний формат email'),
  password: yup.string().required('Пароль є обов\'язковим').min(4, 'Пароль має містити мінімум 4 символи')
})

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: schema,
  initialValues: {
    email: 'john@mail.com',
    password: 'changeme'
  }
})

const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')

const onSubmit = handleSubmit(async (values) => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const success = await authStore.login({
      email: values.email,
      password: values.password
    })

    if (success) {
      const redirect = route.query.redirect as string
      router.push(redirect || { name: 'home' })
    } else {
      errorMessage.value = authStore.error || 'Помилка авторизації'
    }
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message || 'Помилка авторизації'
  } finally {
    isLoading.value = false
  }
})

const testAccounts = [
  { email: 'john@mail.com', password: 'changeme', role: 'customer' },
  { email: 'maria@mail.com', password: '12345', role: 'customer' }
]

const fillTestAccount = (account: { email: string; password: string }) => {
  email.value = account.email
  password.value = account.password
}
</script>

<template>
  <div class="login-view">
    <div class="login-container">
      <div class="login-info">
        <div class="info-content">
          <h1 class="info-title">
            <span class="emoji">🎰</span>
            Lottery App
          </h1>
          <p class="info-description">
            Увійдіть до системи, щоб брати участь у розіграшах та керувати учасниками
          </p>
          <div class="info-features">
            <div class="info-feature">
              <span class="feature-icon">✨</span>
              <span>Безпечна авторизація</span>
            </div>
            <div class="info-feature">
              <span class="feature-icon">🎯</span>
              <span>Легке управління</span>
            </div>
            <div class="info-feature">
              <span class="feature-icon">🏆</span>
              <span>Миттєві результати</span>
            </div>
          </div>
        </div>
      </div>

      <div class="login-form-wrapper">
        <div class="login-form-container">
          <h2 class="form-title">Вхід до системи</h2>
          <p class="form-subtitle">Введіть ваші дані для входу</p>

          <Transition name="fade">
            <div v-if="errorMessage" class="alert alert-error">
              <span class="alert-icon">⚠️</span>
              <span>{{ errorMessage }}</span>
            </div>
          </Transition>

          <form @submit="onSubmit" class="login-form">
            <BaseInput
              v-model="email"
              v-bind="emailAttrs"
              label="Email"
              type="email"
              placeholder="example@mail.com"
              :error="errors.email"
              required
            />

            <BaseInput
              v-model="password"
              v-bind="passwordAttrs"
              label="Пароль"
              type="password"
              placeholder="Введіть пароль"
              :error="errors.password"
              required
            />

            <BaseButton
              type="submit"
              variant="primary"
              full-width
              :loading="isLoading"
              :disabled="isLoading"
            >
              {{ isLoading ? 'Вхід...' : 'Увійти' }}
            </BaseButton>
          </form>

          <div class="test-accounts">
            <p class="test-accounts-title">Тестові облікові записи:</p>
            <div class="test-accounts-list">
              <button
                v-for="(account, index) in testAccounts"
                :key="index"
                type="button"
                class="test-account-btn"
                @click="fillTestAccount(account)"
              >
                <span class="test-account-email">{{ account.email }}</span>
                <span class="test-account-role">({{ account.role }})</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.login-view {
  min-height: calc(100vh - 70px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
}

.login-container {
  max-width: 1100px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

@media (max-width: 768px) {
  .login-container {
    grid-template-columns: 1fr;
  }
}

.login-info {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  color: white;
  padding: 3rem;
  display: flex;
  align-items: center;
}

@media (max-width: 768px) {
  .login-info {
    display: none;
  }
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.info-title {
  font-size: 2.5rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.emoji {
  font-size: 3rem;
}

.info-description {
  font-size: 1.125rem;
  line-height: 1.8;
  opacity: 0.95;
}

.info-features {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-feature {
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1.125rem;
}

.feature-icon {
  font-size: 1.5rem;
}

.login-form-wrapper {
  padding: 3rem;
  display: flex;
  align-items: center;
}

@media (max-width: 768px) {
  .login-form-wrapper {
    padding: 2rem;
  }
}

.login-form-container {
  width: 100%;
}

.form-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.form-subtitle {
  color: #6b7280;
  margin-bottom: 2rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.alert {
  padding: 1rem;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.alert-error {
  background-color: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.alert-icon {
  font-size: 1.25rem;
}

.test-accounts {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.test-accounts-title {
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.75rem;
  font-weight: 600;
}

.test-accounts-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.test-account-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1rem;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
}

.test-account-btn:hover {
  background-color: #f3f4f6;
  border-color: #8b5cf6;
  transform: translateX(4px);
}

.test-account-email {
  font-size: 0.875rem;
  color: #1f2937;
  font-weight: 500;
}

.test-account-role {
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: uppercase;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>