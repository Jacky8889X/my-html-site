'use client'

import Link from 'next/link'
import { ROUTES } from '@/lib/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 dark:text-slate-400 py-12 border-t border-slate-800">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h4 className="font-bold text-white dark:text-slate-50">企業內部管理系統</h4>
            <p className="text-sm leading-relaxed">
              提供完整的企業內部管理解決方案，包括用戶認證、權限管理、文件共享和公告發布。
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-white dark:text-slate-50">快速導航</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={ROUTES.HOME} className="hover:text-primary-400 transition-colors duration-200">
                  首頁
                </Link>
              </li>
              <li>
                <Link href={ROUTES.DASHBOARD} className="hover:text-primary-400 transition-colors duration-200">
                  儀表板
                </Link>
              </li>
              <li>
                <Link href={ROUTES.DOCUMENTS} className="hover:text-primary-400 transition-colors duration-200">
                  文件
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-bold text-white dark:text-slate-50">支持</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-primary-400 transition-colors duration-200">
                  幫助中心
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-400 transition-colors duration-200">
                  聯繫我們
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-400 transition-colors duration-200">
                  隱私政策
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-bold text-white dark:text-slate-50">社交媒體</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-primary-600 transition-colors duration-200"
              >
                f
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-primary-600 transition-colors duration-200"
              >
                𝕏
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-primary-600 transition-colors duration-200"
              >
                in
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              &copy; {currentYear} 企業內部管理系統. 版權所有。
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="hover:text-primary-400 transition-colors duration-200">
                隱私條款
              </Link>
              <Link href="#" className="hover:text-primary-400 transition-colors duration-200">
                服務條款
              </Link>
              <Link href="#" className="hover:text-primary-400 transition-colors duration-200">
                Cookie 設置
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
