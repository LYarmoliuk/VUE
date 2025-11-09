import { BaseRepository } from './BaseRepository'
import { API_ENDPOINTS } from '@/api/endpoints'
import type { User, CreateUserDto, UpdateUserDto } from '@/models/User'
import axiosInstance from '@/api/axiosInstance'
import type { AxiosResponse } from 'axios'

/**
 * Репозиторій для роботи з користувачами
 */
export class UserRepository extends BaseRepository<User> {
  constructor() {
    super(API_ENDPOINTS.USERS.GET_ALL)
  }

  /**
   * Створити нового користувача
   */
  async createUser(userData: CreateUserDto): Promise<User> {
    try {
      const response: AxiosResponse<User> = await axiosInstance.post(
        API_ENDPOINTS.USERS.CREATE,
        userData
      )
      return response.data
    } catch (error) {
      console.error('Error creating user:', error)
      throw error
    }
  }

  /**
   * Оновити дані користувача
   */
  async updateUser(id: number, userData: UpdateUserDto): Promise<User> {
    try {
      const response: AxiosResponse<User> = await axiosInstance.put(
        API_ENDPOINTS.USERS.UPDATE(id),
        userData
      )
      return response.data
    } catch (error) {
      console.error(`Error updating user with id ${id}:`, error)
      throw error
    }
  }

  /**
   * Видалити користувача
   */
  async deleteUser(id: number): Promise<boolean> {
    try {
      await axiosInstance.delete(API_ENDPOINTS.USERS.DELETE(id))
      return true
    } catch (error) {
      console.error(`Error deleting user with id ${id}:`, error)
      throw error
    }
  }

  /**
   * Перевірити чи доступний email
   */
  async checkEmailAvailability(email: string): Promise<boolean> {
    try {
      const response: AxiosResponse<{ isAvailable: boolean }> = await axiosInstance.post(
        API_ENDPOINTS.USERS.CHECK_EMAIL,
        { email }
      )
      return response.data.isAvailable
    } catch (error) {
      console.error('Error checking email availability:', error)
      return false
    }
  }

  /**
   * Пошук користувачів за ім'ям або email
   */
  async searchUsers(query: string): Promise<User[]> {
    try {
      const allUsers = await this.getAll()
      const lowerQuery = query.toLowerCase()
      
      return allUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(lowerQuery) ||
          user.email.toLowerCase().includes(lowerQuery)
      )
    } catch (error) {
      console.error('Error searching users:', error)
      throw error
    }
  }

  /**
   * Отримати користувачів за роллю
   */
  async getUsersByRole(role: 'customer' | 'admin'): Promise<User[]> {
    try {
      const allUsers = await this.getAll()
      return allUsers.filter((user) => user.role === role)
    } catch (error) {
      console.error(`Error fetching users by role ${role}:`, error)
      throw error
    }
  }

  /**
   * Отримати випадкових користувачів для лотереї
   */
  async getRandomUsers(count: number): Promise<User[]> {
    try {
      const allUsers = await this.getAll()
      const shuffled = allUsers.sort(() => 0.5 - Math.random())
      return shuffled.slice(0, count)
    } catch (error) {
      console.error('Error getting random users:', error)
      throw error
    }
  }
}

// Експортуємо єдиний екземпляр репозиторія (Singleton pattern)
export const userRepository = new UserRepository()