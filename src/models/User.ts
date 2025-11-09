// Модель User згідно з Platzi Fake API

export interface User {
  id: number
  email: string
  password: string
  name: string
  role: 'customer' | 'admin'
  avatar: string
  creationAt?: string
  updatedAt?: string
}

// DTO (Data Transfer Object) для створення користувача
export interface CreateUserDto {
  name: string
  email: string
  password: string
  avatar: string
}

// DTO для оновлення користувача
export interface UpdateUserDto {
  email?: string
  name?: string
  password?: string
  avatar?: string
}

// Response від API для списку користувачів
export type UsersResponse = User[]

// Response від API для одного користувача
export type UserResponse = User

// Помилки валідації
export interface UserValidationError {
  field: string
  message: string
}

// Клас для роботи з User (опціонально, для додаткової логіки)
export class UserModel implements User {
  id: number
  email: string
  password: string
  name: string
  role: 'customer' | 'admin'
  avatar: string
  creationAt?: string
  updatedAt?: string

  constructor(data: User) {
    this.id = data.id
    this.email = data.email
    this.password = data.password
    this.name = data.name
    this.role = data.role
    this.avatar = data.avatar
    this.creationAt = data.creationAt
    this.updatedAt = data.updatedAt
  }

  // Метод для отримання повного імені
  getFullInfo(): string {
    return `${this.name} (${this.email})`
  }

  // Перевірка чи користувач адмін
  isAdmin(): boolean {
    return this.role === 'admin'
  }

  // Метод для отримання initials (перші літери імені)
  getInitials(): string {
    return this.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }
}