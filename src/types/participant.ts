import type { User } from '@/models/User'

// Використовуємо User з API як Participant для лотереї
export type Participant = User

// Дані форми для лотереї (спрощена версія User)
export interface ParticipantFormData {
  name: string
  email: string
  avatar?: string
}

// Помилки валідації форми
export interface FormErrors {
  name?: string
  email?: string
  avatar?: string
}

// Winner - переможець лотереї
export interface Winner {
  user: User
  position: number // 1, 2, 3
  timestamp: Date
}

// Статистика лотереї
export interface LotteryStats {
  totalParticipants: number
  totalWinners: number
  lastDrawDate: Date | null
}