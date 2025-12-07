'use client'

import Link from 'next/link'
import { ROUTES } from '@/lib/constants'

export default function AnnouncementsPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link
            href={ROUTES.DASHBOARD}
            className="text-primary-600 dark:text-primary-400 hover:underline"
          >
            ← 返回儀表板
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            公告系統
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            此功能正在開發中
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-12 text-center">
          <div className="text-6xl mb-4">📢</div>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
            企業公告發布系統
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            用於發布、管理和接收企業級公告的功能將在後續階段實現
          </p>
          <Link
            href={ROUTES.HOME}
            className="inline-block px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            返回首頁
          </Link>
        </div>
      </div>
    </div>
  )
}
