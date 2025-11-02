<script setup lang="ts">
import { computed } from 'vue'
import type { Participant } from '@/types/participant'
import BaseButton from './ui/BaseButton.vue'
import WinnerCard from './WinnerCard.vue'

interface Props {
  winners: Participant[]
  participants: Participant[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'select-winner': []
  'remove-winner': [id: string]
}>()

const availableParticipants = computed(() => {
  const winnerIds = new Set(props.winners.map(w => w.id))
  return props.participants.filter(p => !winnerIds.has(p.id))
})

const isNewWinnerDisabled = computed(() => {
  return props.winners.length >= 3 || availableParticipants.value.length === 0
})
</script>

<template>
  <div class="bg-white rounded-lg shadow-lg p-6">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-2xl font-bold text-gray-800">Переможці</h2>
      <BaseButton
        variant="success"
        :disabled="isNewWinnerDisabled"
        @click="emit('select-winner')"
      >
        New Winner
      </BaseButton>
    </div>

    <div v-if="winners.length === 0" class="text-center py-12 text-gray-400">
      <p class="text-lg">Переможців ще немає</p>
      <p class="text-sm mt-2">Натисніть "New Winner" щоб обрати переможця</p>
    </div>

    <div v-else class="space-y-3">
      <WinnerCard
        v-for="(winner, index) in winners"
        :key="winner.id"
        :winner="winner"
        :index="index"
        @remove="emit('remove-winner', $event)"
      />
    </div>
  </div>
</template>