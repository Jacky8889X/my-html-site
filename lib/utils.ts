import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * 通用工具函數
 */

/**
 * 合併 className 的工具函數
 * 使用 clsx 和 tailwind-merge 確保 Tailwind CSS 類名正確合併
 * @param classes - 類名值 (字符串、對象、陣列等)
 * @returns 合併後的類名字符串
 */
export function cn(...classes: ClassValue[]): string {
  return twMerge(clsx(classes))
}

/**
 * 日期格式化函數
 * @param date - 日期對象
 * @param format - 格式字符串 (預設: 'YYYY-MM-DD HH:mm:ss')
 * @returns 格式化後的日期字符串
 */
export function formatDate(date: Date | string, format = 'YYYY-MM-DD HH:mm:ss'): string {
  const d = typeof date === 'string' ? new Date(date) : date

  if (isNaN(d.getTime())) {
    return ''
  }

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 文字截斷函數
 * @param text - 要截斷的文字
 * @param length - 最大長度
 * @param suffix - 後綴符號 (預設: '...')
 * @returns 截斷後的文字
 */
export function truncate(text: string, length = 50, suffix = '...'): string {
  if (text.length <= length) {
    return text
  }
  return text.slice(0, length) + suffix
}

/**
 * 延遲函數 (異步)
 * @param ms - 延遲毫秒數
 * @returns Promise
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * 驗證電子郵件
 * @param email - 電子郵件地址
 * @returns 是否有效
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * 驗證 URL
 * @param url - URL 字符串
 * @returns 是否有效
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * 將對象轉換為查詢字符串
 * @param obj - 對象
 * @returns 查詢字符串
 */
export function toQueryString(obj: Record<string, string | number | boolean>): string {
  const params = new URLSearchParams()
  Object.entries(obj).forEach(([key, value]) => {
    params.append(key, String(value))
  })
  return params.toString()
}

/**
 * 複製文本到剪貼板
 * @param text - 要複製的文本
 * @returns Promise<boolean>
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * 格式化檔案大小
 * @param bytes - 字節數
 * @returns 格式化後的檔案大小字符串
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
}

/**
 * 深度合併對象
 * @param target - 目標對象
 * @param source - 源對象
 * @returns 合併後的對象
 */
export function deepMerge<T extends Record<string, any>>(target: T, source: Partial<T>): T {
  const result = { ...target }

  Object.keys(source).forEach((key) => {
    const sourceValue = source[key as keyof T]
    const targetValue = target[key as keyof T]

    if (
      typeof sourceValue === 'object' &&
      sourceValue !== null &&
      !Array.isArray(sourceValue) &&
      typeof targetValue === 'object' &&
      targetValue !== null &&
      !Array.isArray(targetValue)
    ) {
      result[key as keyof T] = deepMerge(targetValue, sourceValue)
    } else {
      result[key as keyof T] = sourceValue as T[keyof T]
    }
  })

  return result
}
