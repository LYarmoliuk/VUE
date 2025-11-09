<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Мобільне меню
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Навігаційні пункти
interface NavItem {
  name: string
  label: string
  icon: string
}

const navItems: NavItem[] = [
  { name: 'home', label: 'Головна', icon: '🏠' },
  { name: 'lottery', label: 'Лотерея', icon: '🎰' },
  { name: 'users', label: 'Користувачі', icon: '👥' },
  { name: 'about', label: 'Про нас', icon: 'ℹ️' }
]
</script>

<template>
  <nav class="navigation">
    <!-- Desktop Navigation -->
    <ul class="nav-list desktop-nav">
      <li
        v-for="item in navItems"
        :key="item.name"
        class="nav-item"
      >
        <router-link
          :to="{ name: item.name }"
          class="nav-link"
          :class="{ 'router-link-active': route.name === item.name }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label">{{ item.label }}</span>
        </router-link>
      </li>
    </ul>

    <!-- Mobile Menu Button -->
    <button
      class="mobile-menu-button"
      @click="toggleMobileMenu"
      aria-label="Toggle menu"
    >
      <span v-if="!isMobileMenuOpen">☰</span>
      <span v-else>✕</span>
    </button>

    <!-- Mobile Navigation -->
    <Transition name="slide-fade">
      <div v-if="isMobileMenuOpen" class="mobile-nav-overlay" @click="closeMobileMenu">
        <ul class="nav-list mobile-nav" @click.stop>
          <li
            v-for="item in navItems"
            :key="item.name"
            class="nav-item"
          >
            <router-link
              :to="{ name: item.name }"
              class="nav-link"
              :class="{ 'router-link-active': route.name === item.name }"
              @click="closeMobileMenu"
            >
              <span class="nav-icon">{{ item.icon }}</span>
              <span class="nav-label">{{ item.label }}</span>
            </router-link>
          </li>
        </ul>
      </div>
    </Transition>
  </nav>
</template>

<style scoped lang="scss">
.navigation {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.nav-list {
  display: flex;
  list-style: none;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
}

.nav-item {
  position: relative;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border-radius: 0.5rem;
  color: #4b5563;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    background-color: #f3f4f6;
    color: #8b5cf6;
    transform: translateY(-2px);
  }

  &.router-link-active {
    color: #8b5cf6;
    background-color: #ede9fe;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 80%;
      height: 3px;
      background: linear-gradient(90deg, #8b5cf6 0%, #7c3aed 100%);
      border-radius: 2px 2px 0 0;
    }
  }
}

.nav-icon {
  font-size: 1.25rem;
}

.nav-label {
  white-space: nowrap;
}

// Mobile Menu
.mobile-menu-button {
  display: none;
  background: none;
  border: none;
  font-size: 1.75rem;
  cursor: pointer;
  color: #4b5563;
  transition: color 0.3s ease;

  &:hover {
    color: #8b5cf6;
  }
}

.mobile-nav-overlay {
  display: none;
}

// Responsive
@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }

  .mobile-menu-button {
    display: block;
  }

  .mobile-nav-overlay {
    display: block;
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }

  .mobile-nav {
    position: fixed;
    top: 70px;
    right: 0;
    width: 280px;
    max-width: 80%;
    background: white;
    box-shadow: -2px 0 8px rgba(0, 0, 0, 0.1);
    padding: 1.5rem 0;
    flex-direction: column;
    gap: 0;
    border-radius: 0;
    height: calc(100vh - 70px);
    overflow-y: auto;
  }

  .mobile-nav .nav-item {
    width: 100%;
  }

  .mobile-nav .nav-link {
    padding: 1rem 1.5rem;
    border-radius: 0;
    justify-content: flex-start;

    &::after {
      display: none;
    }

    &.router-link-active {
      border-left: 4px solid #8b5cf6;
      background-color: #faf5ff;
    }
  }
}

// Transitions
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from {
  transform: translateX(20px);
  opacity: 0;
}

.slide-fade-leave-to {
  opacity: 0;
}
</style>