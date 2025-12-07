'use client'

import Link from 'next/link'
import { ROUTES } from '@/lib/constants'

export default function AdminPage() {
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
            管理員面板
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            此功能正在開發中
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {[
            { title: '用戶管理', icon: '👥' },
            { title: '系統日誌', icon: '📝' },
            { title: '權限設置', icon: '🔒' },
            { title: '系統監控', icon: '📊' },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 text-center"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                敬請期待
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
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
