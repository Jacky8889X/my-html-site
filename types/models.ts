// 應用程式基礎型別
export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile {
  userId: string
  department: string
  position: string
  phone?: string
  bio?: string
}

// 用戶角色枚舉
export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  USER = 'user',
  GUEST = 'guest',
}

// 權限型別
export interface Permission {
  id: string
  name: string
  description: string
  resource: string
  action: string
}

export interface Role {
  id: string
  name: string
  description: string
  permissions: Permission[]
  createdAt: Date
  updatedAt: Date
}

// 文件管理型別
export interface Document {
  id: string
  title: string
  description?: string
  url: string
  mimeType: string
  size: number
  uploadedBy: string
  createdAt: Date
  updatedAt: Date
}

// 公告系統型別
export interface Announcement {
  id: string
  title: string
  content: string
  author: string
  status: AnnouncementStatus
  createdAt: Date
  updatedAt: Date
  expiresAt?: Date
}

export enum AnnouncementStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

// API 回應型別
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  code?: number
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number
  page: number
  limit: number
}

// 通用型別
export interface Timestamps {
  createdAt: Date
  updatedAt: Date
}

export interface BaseEntity extends Timestamps {
  id: string
}
