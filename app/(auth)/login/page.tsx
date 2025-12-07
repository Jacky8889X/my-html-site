'use client'

import Link from 'next/link'
import { ROUTES } from '@/lib/constants'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            登入
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            企業內部管理系統
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8">
          <div className="space-y-4 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              此頁面正在開發中
            </p>
            <div className="py-6">
              <div className="text-4xl mb-4">🔐</div>
              <p className="text-slate-500 dark:text-slate-500 mb-6">
                登入功能將在後續階段實現
              </p>
            </div>
            <Link
              href={ROUTES.HOME}
              className="inline-block mt-6 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              返回首頁
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
