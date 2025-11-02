<script setup lang="ts">
import type { Participant } from '@/types/participant'

interface Props {
  winner: Participant
  index: number
}

defineProps<Props>()

const emit = defineEmits<{
  remove: [id: string]
}>()

const getMedal = (index: number) => {
  const medals = ['🥇', '🥈', '🥉']
  return medals[index] || '🏆'
}
</script>

<template>
  <div
    class="bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-400 rounded-lg p-4 flex items-center justify-between winner-card"
  >
    <div class="flex items-center gap-3">
      <span class="text-2xl">{{ getMedal(index) }}</span>
      <div>
        <p class="font-bold text-gray-800">
          {{ winner.firstName }} {{ winner.lastName }}
        </p>
        <p class="text-sm text-gray-600">{{ winner.email }}</p>
      </div>
    </div>
    <button
      @click="emit('remove', winner.id)"
      class="text-red-500 hover:text-red-700 font-bold text-xl transition-colors"
      title="Видалити переможця"
    >
      ×
    </button>
  </div>
</template>

<style scoped>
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
</style>