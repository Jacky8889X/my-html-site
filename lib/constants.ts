/**
 * 系統常數定義
 */

// 應用程式基本資訊
export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || '企業內部管理系統'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
export const APP_DESCRIPTION = '企業內部管理系統 - 提供登入管理、權限控制、儀表板、文件管理和公告發布功能'

// 路由路徑
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  DOCUMENTS: '/dashboard/documents',
  ANNOUNCEMENTS: '/dashboard/announcements',
  SETTINGS: '/dashboard/settings',
  PROFILE: '/dashboard/profile',
  ADMIN: '/dashboard/admin',
} as const

// 用戶角色
export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  USER: 'user',
  GUEST: 'guest',
} as const

// 權限定義
export const PERMISSIONS = {
  // 文件管理
  VIEW_DOCUMENTS: 'view:documents',
  CREATE_DOCUMENT: 'create:document',
  EDIT_DOCUMENT: 'edit:document',
  DELETE_DOCUMENT: 'delete:document',

  // 公告管理
  VIEW_ANNOUNCEMENTS: 'view:announcements',
  CREATE_ANNOUNCEMENT: 'create:announcement',
  EDIT_ANNOUNCEMENT: 'edit:announcement',
  DELETE_ANNOUNCEMENT: 'delete:announcement',

  // 用戶管理
  VIEW_USERS: 'view:users',
  CREATE_USER: 'create:user',
  EDIT_USER: 'edit:user',
  DELETE_USER: 'delete:user',

  // 系統設置
  MANAGE_SETTINGS: 'manage:settings',
  MANAGE_ROLES: 'manage:roles',
} as const

// 角色權限對應
export const ROLE_PERMISSIONS: Record<string, string[]> = {
  admin: Object.values(PERMISSIONS),
  manager: [
    PERMISSIONS.VIEW_DOCUMENTS,
    PERMISSIONS.CREATE_DOCUMENT,
    PERMISSIONS.EDIT_DOCUMENT,
    PERMISSIONS.VIEW_ANNOUNCEMENTS,
    PERMISSIONS.CREATE_ANNOUNCEMENT,
    PERMISSIONS.VIEW_USERS,
  ],
  user: [
    PERMISSIONS.VIEW_DOCUMENTS,
    PERMISSIONS.VIEW_ANNOUNCEMENTS,
  ],
  guest: [
    PERMISSIONS.VIEW_ANNOUNCEMENTS,
  ],
} as const

// 導航菜單項
export const NAVIGATION_ITEMS = [
  {
    id: 'home',
    label: '首頁',
    href: ROUTES.HOME,
    icon: 'home',
  },
  {
    id: 'dashboard',
    label: '儀表板',
    href: ROUTES.DASHBOARD,
    icon: 'dashboard',
    requiresAuth: true,
  },
  {
    id: 'documents',
    label: '文件',
    href: ROUTES.DOCUMENTS,
    icon: 'file',
    requiresAuth: true,
  },
  {
    id: 'announcements',
    label: '公告',
    href: ROUTES.ANNOUNCEMENTS,
    icon: 'bell',
    requiresAuth: true,
  },
] as const

// 功能特性列表
export const FEATURES = [
  {
    id: 'auth',
    title: '安全認證',
    description: '支持 OAuth 2.0 認證，保護企業數據安全',
    icon: 'lock',
  },
  {
    id: 'rbac',
    title: '權限管理',
    description: '基于角色的訪問控制 (RBAC)，靈活分配權限',
    icon: 'shield',
  },
  {
    id: 'dashboard',
    title: '儀表板',
    description: '直觀的數據展示和統計分析功能',
    icon: 'chart',
  },
  {
    id: 'documents',
    title: '文件管理',
    description: '集中管理企業文檔，方便共享和協作',
    icon: 'folder',
  },
  {
    id: 'announcements',
    title: '公告系統',
    description: '及時發布和管理企業級公告信息',
    icon: 'bell',
  },
  {
    id: 'integration',
    title: '集成擴展',
    description: '支持第三方系統集成和 API 接口',
    icon: 'plug',
  },
] as const

// 頁面標題和描述
export const PAGE_METADATA = {
  home: {
    title: `${APP_NAME} - 首頁`,
    description: APP_DESCRIPTION,
  },
  dashboard: {
    title: `${APP_NAME} - 儀表板`,
    description: '查看系統概覽和個人數據',
  },
  documents: {
    title: `${APP_NAME} - 文件管理`,
    description: '管理和共享企業文檔',
  },
  announcements: {
    title: `${APP_NAME} - 公告`,
    description: '查看最新的企業公告信息',
  },
} as const

// API 基礎路徑
export const API_ROUTES = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  AUTH: '/api/auth',
  USERS: '/api/users',
  DOCUMENTS: '/api/documents',
  ANNOUNCEMENTS: '/api/announcements',
} as const

// 常用的延遲時間 (毫秒)
export const DELAYS = {
  SHORT: 300,
  MEDIUM: 500,
  LONG: 1000,
} as const

// 文件上傳設置
export const UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10 MB
  ALLOWED_MIME_TYPES: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'image/jpeg',
    'image/png',
    'text/plain',
  ],
} as const

// 分頁默認值
export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 100,
} as const
