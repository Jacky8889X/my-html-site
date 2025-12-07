'use client'

import Link from 'next/link'
import { APP_NAME, ROUTES } from '@/lib/constants'

export default function Header() {
  return (
    <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="container-custom flex items-center justify-between h-16">
        {/* Logo / Brand */}
        <Link href={ROUTES.HOME} className="flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary-600 to-primary-700">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          <span className="hidden md:inline font-bold text-lg text-slate-900 dark:text-white">
            {APP_NAME}
          </span>
        </Link>

        {/* Navigation Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href={ROUTES.HOME}
            className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
          >
            首頁
          </Link>
          <Link
            href={ROUTES.DASHBOARD}
            className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
          >
            儀表板
          </Link>
          <Link
            href={ROUTES.DOCUMENTS}
            className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"
          >
            文件
          </Link>
        </nav>

        {/* User Menu */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:inline-block btn-primary text-sm">
            登入
          </button>
          <div className="md:hidden">
            <button className="p-2 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400">
              ☰
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
