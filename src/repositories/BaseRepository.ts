import axiosInstance from '@/api/axiosInstance'
import type { AxiosResponse } from 'axios'

/**
 * Базовий репозиторій для всіх репозиторіїв
 * Надає базові CRUD операції
 */
export abstract class BaseRepository<T> {
  protected readonly resourcePath: string

  constructor(resourcePath: string) {
    this.resourcePath = resourcePath
  }

  /**
   * Отримати всі записи
   */
  async getAll(): Promise<T[]> {
    try {
      const response: AxiosResponse<T[]> = await axiosInstance.get(this.resourcePath)
      return response.data
    } catch (error) {
      console.error(`Error fetching all ${this.resourcePath}:`, error)
      throw error
    }
  }

  /**
   * Отримати запис за ID
   */
  async getById(id: number): Promise<T> {
    try {
      const response: AxiosResponse<T> = await axiosInstance.get(`${this.resourcePath}/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching ${this.resourcePath} by id ${id}:`, error)
      throw error
    }
  }

  /**
   * Створити новий запис
   */
  async create(data: Partial<T>): Promise<T> {
    try {
      const response: AxiosResponse<T> = await axiosInstance.post(this.resourcePath, data)
      return response.data
    } catch (error) {
      console.error(`Error creating ${this.resourcePath}:`, error)
      throw error
    }
  }

  /**
   * Оновити запис
   */
  async update(id: number, data: Partial<T>): Promise<T> {
    try {
      const response: AxiosResponse<T> = await axiosInstance.put(
        `${this.resourcePath}/${id}`,
        data
      )
      return response.data
    } catch (error) {
      console.error(`Error updating ${this.resourcePath} with id ${id}:`, error)
      throw error
    }
  }

  /**
   * Видалити запис
   */
  async delete(id: number): Promise<boolean> {
    try {
      await axiosInstance.delete(`${this.resourcePath}/${id}`)
      return true
    } catch (error) {
      console.error(`Error deleting ${this.resourcePath} with id ${id}:`, error)
      throw error
    }
  }

  /**
   * Отримати з пагінацією (якщо API підтримує)
   */
  async getPaginated(offset: number = 0, limit: number = 10): Promise<T[]> {
    try {
      const response: AxiosResponse<T[]> = await axiosInstance.get(this.resourcePath, {
        params: { offset, limit }
      })
      return response.data
    } catch (error) {
      console.error(`Error fetching paginated ${this.resourcePath}:`, error)
      throw error
    }
  }
}