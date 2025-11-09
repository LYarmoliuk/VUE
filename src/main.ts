import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Створюємо екземпляр додатку
const app = createApp(App)

// Підключаємо Pinia (state management)
app.use(createPinia())

// Підключаємо Vue Router
app.use(router)

// Монтуємо додаток
app.mount('#app')