import type { Participant } from '@/types/participant'

const STORAGE_KEY = 'lottery-participants'

export const storageUtils = {
  // Отримати учасників з localStorage
  getParticipants(): Participant[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch (error) {
      console.error('Error loading participants:', error)
      return []
    }
  },

  // Зберегти учасників в localStorage
  saveParticipants(participants: Participant[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(participants))
    } catch (error) {
      console.error('Error saving participants:', error)
    }
  },

  // Перевірка унікальності email
  isEmailUnique(email: string, excludeId?: string): boolean {
    const participants = this.getParticipants()
    return !participants.some(
      (p) => p.email.toLowerCase() === email.toLowerCase() && p.id !== excludeId
    )
  }
}