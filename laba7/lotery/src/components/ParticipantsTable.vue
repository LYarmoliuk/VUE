<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Participant } from '@/types/participant'
import BaseButton from './ui/BaseButton.vue'
import SearchBar from './SearchBar.vue'

interface Props {
  participants: Participant[]
  winners: Participant[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'edit-participant': [participant: Participant]
  'delete-participant': [participant: Participant]
}>()

type SortField = 'firstName' | 'birthDate' | null
type SortOrder = 'asc' | 'desc'

const sortField = ref<SortField>(null)
const sortOrder = ref<SortOrder>('asc')
const searchQuery = ref('')

const handleFilterByName = (query: string) => {
  searchQuery.value = query
}

const filteredAndSortedParticipants = computed(() => {
  let result = [...props.participants]

  // Фільтрація
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(p =>
      p.firstName.toLowerCase().includes(query) ||
      p.lastName.toLowerCase().includes(query)
    )
  }

  // Сортування
  if (sortField.value) {
    result.sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      if (sortField.value === 'firstName') {
        aValue = `${a.firstName} ${a.lastName}`.toLowerCase()
        bValue = `${b.firstName} ${b.lastName}`.toLowerCase()
      } else if (sortField.value === 'birthDate') {
        aValue = new Date(a.birthDate).getTime()
        bValue = new Date(b.birthDate).getTime()
      } else {
        return 0
      }

      if (aValue < bValue) return sortOrder.value === 'asc' ? -1 : 1
      if (aValue > bValue) return sortOrder.value === 'asc' ? 1 : -1
      return 0
    })
  }

  return result
})

const toggleSort = (field: SortField) => {
  if (sortField.value === field) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortField.value = field
    sortOrder.value = 'asc'
  }
}

const isWinner = (participantId: string) => {
  return props.winners.some(w => w.id === participantId)
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-lg p-6">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-2xl font-bold text-gray-800"> Список учасників</h2>
    </div>

    <!-- Search Bar -->
    <div class="mb-4">
      <SearchBar @filter-by-name="handleFilterByName" />
    </div>

    <div v-if="participants.length === 0" class="text-center py-12 text-gray-400">
      <p class="text-lg">Учасників ще немає</p>
      <p class="text-sm mt-2">Зареєструйте першого учасника</p>
    </div>

    <div v-else class="overflow-x-auto">
      <table class="w-full">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              <button
                @click="toggleSort('firstName')"
                class="flex items-center gap-1 hover:text-gray-700"
              >
                Ім'я
                <svg
                  v-if="sortField === 'firstName'"
                  class="w-4 h-4"
                  :class="{ 'rotate-180': sortOrder === 'desc' }"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                </svg>
              </button>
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
              <button
                @click="toggleSort('birthDate')"
                class="flex items-center gap-1 hover:text-gray-700"
              >
                Дата народження
                <svg
                  v-if="sortField === 'birthDate'"
                  class="w-4 h-4"
                  :class="{ 'rotate-180': sortOrder === 'desc' }"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                </svg>
              </button>
            </th>
            <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Дії
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr
            v-for="participant in filteredAndSortedParticipants"
            :key="participant.id"
            :class="{ 'bg-yellow-50': isWinner(participant.id) }"
            class="hover:bg-purple-50 transition-colors"
          >
            <td class="px-4 py-3 whitespace-nowrap">
              <div class="flex items-center">
                <span v-if="isWinner(participant.id)" class="mr-2">🏆</span>
                {{ participant.firstName }}
              </div>
            </td>
            <td class="px-4 py-3 whitespace-nowrap">{{ participant.lastName }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ participant.email }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ participant.phone }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ participant.birthDate }}</td>
            <td class="px-4 py-3 whitespace-nowrap">
              <div class="flex gap-2">
                <BaseButton
                  variant="primary"
                  @click="emit('edit-participant', participant)"
                >
                  Редагувати
                </BaseButton>
                <BaseButton
                  variant="danger"
                  @click="emit('delete-participant', participant)"
                >
                  Видалити
                </BaseButton>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.rotate-180 {
  transform: rotate(180deg);
}

tbody tr {
  transition: background-color 0.2s ease;
}
</style>