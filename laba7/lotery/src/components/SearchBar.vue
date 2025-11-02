<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  'filter-by-name': [query: string]
}>()

const searchQuery = ref('')

const handleInput = () => {
  emit('filter-by-name', searchQuery.value)
}

const clearSearch = () => {
  searchQuery.value = ''
  emit('filter-by-name', '')
}
</script>

<template>
  <div class="relative">
    <input
      v-model="searchQuery"
      @input="handleInput"
      type="text"
      placeholder="Пошук за ім'ям..."
      class="w-full pl-10 pr-10 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
    />
    <!-- Search Icon -->
    <svg
      class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
    <!-- Clear Button -->
    <button
      v-if="searchQuery"
      @click="clearSearch"
      class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  </div>
</template>