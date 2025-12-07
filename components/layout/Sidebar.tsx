'use client'

import Link from 'next/link'
import { ROUTES } from '@/lib/constants'

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 h-screen sticky top-0 overflow-y-auto">
      <div className="p-6">
        <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-6">菜單</h2>

        <nav className="space-y-2">
          {/* Dashboard */}
          <Link
            href={ROUTES.DASHBOARD}
            className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
          >
            📊 儀表板
          </Link>

          {/* Documents */}
          <Link
            href={ROUTES.DOCUMENTS}
            className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
          >
            📁 文件管理
          </Link>

          {/* Announcements */}
          <Link
            href={ROUTES.ANNOUNCEMENTS}
            className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
          >
            📢 公告
          </Link>

          {/* Settings */}
          <Link
            href={ROUTES.SETTINGS}
            className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
          >
            ⚙️ 設置
          </Link>
        </nav>

        {/* Admin Section */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h3 className="font-semibold text-sm text-slate-600 dark:text-slate-400 mb-3 px-4">
            管理員功能
          </h3>
          <nav className="space-y-2">
            <Link
              href={ROUTES.ADMIN}
              className="block px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
            >
              👥 用戶管理
            </Link>
          </nav>
        </div>
      </div>
    </aside>
  )
}
