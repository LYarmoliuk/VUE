<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import type { Participant, FormData } from '@/types/participant'
import { storageUtils } from '@/utils/storage'
import WinnersList from '@/components/WinnersList.vue'
import RegistrationForm from '@/components/RegistrationForm.vue'
import ParticipantsTable from '@/components/ParticipantsTable.vue'
import Modal from '@/components/ui/Modal.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

// Стан
const participants = ref<Participant[]>([])
const winners = ref<Participant[]>([])

// Модальні вікна
const showEditModal = ref(false)
const showDeleteModal = ref(false)
const editingParticipant = ref<Participant | null>(null)
const deletingParticipant = ref<Participant | null>(null)

// Дані форми редагування
const editFormData = ref<FormData>({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  birthDate: ''
})

const editErrors = ref<Record<string, string>>({})
const editTouched = ref<Record<string, boolean>>({})

// Завантаження з localStorage при монтуванні
onMounted(() => {
  participants.value = storageUtils.getParticipants()
})

// Watcher: зберігаємо в localStorage при зміні
watch(
  participants,
  (newParticipants) => {
    storageUtils.saveParticipants(newParticipants)
  },
  { deep: true }
)

// Додавання учасника
const handleSaveParticipant = (data: FormData) => {
  // Перевірка унікальності email
  if (!storageUtils.isEmailUnique(data.email)) {
    alert('Учасник з таким email вже існує!')
    return
  }

  const newParticipant: Participant = {
    id: Date.now().toString(),
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    birthDate: data.birthDate
  }

  participants.value.push(newParticipant)
}

// Вибір переможця
const handleSelectWinner = () => {
  const winnerIds = new Set(winners.value.map(w => w.id))
  const available = participants.value.filter(p => !winnerIds.has(p.id))

  if (available.length === 0 || winners.value.length >= 3) return

  const randomIndex = Math.floor(Math.random() * available.length)
  const winner = available[randomIndex]!

  winners.value.push(winner)
}

// Видалення переможця
const handleRemoveWinner = (winnerId: string) => {
  winners.value = winners.value.filter(w => w.id !== winnerId)
}

// Відкрити модальне вікно редагування
const handleEditParticipant = (participant: Participant) => {
  editingParticipant.value = participant
  editFormData.value = {
    firstName: participant.firstName,
    lastName: participant.lastName,
    email: participant.email,
    phone: participant.phone,
    birthDate: participant.birthDate
  }
  editErrors.value = {}
  editTouched.value = {}
  showEditModal.value = true
}

// Валідація поля редагування
const validateEditField = (field: keyof FormData) => {
  const value = editFormData.value[field]
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phoneRegex = /^(\+380|380|0)\d{9}$/

  switch (field) {
    case 'firstName':
    case 'lastName':
      if (!value.trim()) {
        editErrors.value[field] = 'Це поле є обов\'язковим'
      } else {
        delete editErrors.value[field]
      }
      break

    case 'email':
      if (!value.trim()) {
        editErrors.value.email = 'Це поле є обов\'язковим'
      } else if (!emailRegex.test(value)) {
        editErrors.value.email = 'Невірний формат електронної пошти'
      } else if (!storageUtils.isEmailUnique(value, editingParticipant.value?.id)) {
        editErrors.value.email = 'Учасник з таким email вже існує'
      } else {
        delete editErrors.value.email
      }
      break

    case 'phone':
      if (!value.trim()) {
        editErrors.value.phone = 'Це поле є обов\'язковим'
      } else if (!phoneRegex.test(value)) {
        editErrors.value.phone = 'Невірний формат телефону'
      } else {
        delete editErrors.value.phone
      }
      break

    case 'birthDate':
      if (!value) {
        editErrors.value.birthDate = 'Це поле є обов\'язковим'
      } else {
        const selectedDate = new Date(value)
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        if (selectedDate > today) {
          editErrors.value.birthDate = 'Дата не може бути у майбутньому'
        } else {
          delete editErrors.value.birthDate
        }
      }
      break
  }
}

// Оновлення учасника
const handleUpdateParticipant = () => {
  // Валідація всіх полів
  const fields: (keyof FormData)[] = ['firstName', 'lastName', 'email', 'phone', 'birthDate']
  fields.forEach(field => {
    editTouched.value[field] = true
    validateEditField(field)
  })

  if (Object.keys(editErrors.value).length > 0) {
    return
  }

  if (!editingParticipant.value) return

  const index = participants.value.findIndex(p => p.id === editingParticipant.value!.id)
  if (index !== -1) {
    participants.value[index] = {
      ...editingParticipant.value,
      firstName: editFormData.value.firstName.trim(),
      lastName: editFormData.value.lastName.trim(),
      email: editFormData.value.email.trim(),
      phone: editFormData.value.phone.trim(),
      birthDate: editFormData.value.birthDate
    }

    // Оновлюємо переможця якщо він є в списку
    const winnerIndex = winners.value.findIndex(w => w.id === editingParticipant.value!.id)
    if (winnerIndex !== -1) {
      winners.value[winnerIndex] = participants.value[index]
    }
  }

  showEditModal.value = false
  editingParticipant.value = null
}

// Відкрити модальне вікно видалення
const handleDeleteParticipant = (participant: Participant) => {
  deletingParticipant.value = participant
  showDeleteModal.value = true
}

// Підтвердити видалення
const confirmDelete = () => {
  if (!deletingParticipant.value) return

  participants.value = participants.value.filter(p => p.id !== deletingParticipant.value!.id)
  winners.value = winners.value.filter(w => w.id !== deletingParticipant.value!.id)

  showDeleteModal.value = false
  deletingParticipant.value = null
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
        <WinnersList
          :winners="winners"
          :participants="participants"
          @select-winner="handleSelectWinner"
          @remove-winner="handleRemoveWinner"
        />

        <!-- Registration Form -->
        <RegistrationForm @save-participant="handleSaveParticipant" />
      </div>

      <!-- Participants Table -->
      <ParticipantsTable
        :participants="participants"
        :winners="winners"
        @edit-participant="handleEditParticipant"
        @delete-participant="handleDeleteParticipant"
      />
    </div>

    <!-- Edit Modal -->
    <Modal
      title="Редагувати учасника"
      :show="showEditModal"
      @close="showEditModal = false"
    >
      <div class="space-y-4">
        <BaseInput
          v-model="editFormData.firstName"
          label="Ім'я"
          required
          :error="editTouched.firstName ? editErrors.firstName : ''"
          @blur="editTouched.firstName = true; validateEditField('firstName')"
          @update:model-value="editTouched.firstName && validateEditField('firstName')"
        />

        <BaseInput
          v-model="editFormData.lastName"
          label="Прізвище"
          required
          :error="editTouched.lastName ? editErrors.lastName : ''"
          @blur="editTouched.lastName = true; validateEditField('lastName')"
          @update:model-value="editTouched.lastName && validateEditField('lastName')"
        />

        <BaseInput
          v-model="editFormData.email"
          label="Email"
          type="email"
          required
          :error="editTouched.email ? editErrors.email : ''"
          @blur="editTouched.email = true; validateEditField('email')"
          @update:model-value="editTouched.email && validateEditField('email')"
        />

        <BaseInput
          v-model="editFormData.phone"
          label="Телефон"
          type="tel"
          required
          :error="editTouched.phone ? editErrors.phone : ''"
          @blur="editTouched.phone = true; validateEditField('phone')"
          @update:model-value="editTouched.phone && validateEditField('phone')"
        />

        <BaseInput
          v-model="editFormData.birthDate"
          label="Дата народження"
          type="date"
          required
          :error="editTouched.birthDate ? editErrors.birthDate : ''"
          @blur="editTouched.birthDate = true; validateEditField('birthDate')"
          @update:model-value="editTouched.birthDate && validateEditField('birthDate')"
        />
      </div>

      <template #footer>
        <div class="flex gap-2 justify-end">
          <BaseButton variant="secondary" @click="showEditModal = false">
            Скасувати
          </BaseButton>
          <BaseButton variant="primary" @click="handleUpdateParticipant">
            Оновити дані
          </BaseButton>
        </div>
      </template>
    </Modal>

    <!-- Delete Confirmation Modal -->
    <Modal
      title="Підтвердження видалення"
      :show="showDeleteModal"
      @close="showDeleteModal = false"
    >
      <p class="text-gray-700">
        Ви дійсно бажаєте видалити учасника
        <strong>"{{ deletingParticipant?.firstName }} {{ deletingParticipant?.lastName }}"</strong>,
        <strong>"{{ deletingParticipant?.email }}"</strong>?
      </p>

      <template #footer>
        <div class="flex gap-2 justify-end">
          <BaseButton variant="secondary" @click="showDeleteModal = false">
            Ні
          </BaseButton>
          <BaseButton variant="danger" @click="confirmDelete">
            Так
          </BaseButton>
        </div>
      </template>
    </Modal>
  </div>
</template>