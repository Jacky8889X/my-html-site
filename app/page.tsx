'use client'

import Link from 'next/link'
import { FEATURES, ROUTES } from '@/lib/constants'

// 圖標映射函數：將語義化的圖標鍵轉換為實際的圖標內容
const getIconEmoji = (iconKey: string): string => {
  const iconMap: Record<string, string> = {
    lock: '🔐',
    shield: '🛡️',
    chart: '📊',
    folder: '📁',
    bell: '📢',
    plug: '🔌',
    home: '🏠',
    dashboard: '📈',
    file: '📄',
  }
  return iconMap[iconKey] || '⭐'
}

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-400px)] flex items-center justify-center py-20 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-primary-950 dark:via-slate-950 dark:to-secondary-950 -z-10" />

        {/* Animated Background Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary-200 dark:bg-primary-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-40 left-10 w-72 h-72 bg-secondary-200 dark:bg-secondary-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 right-1/3 w-72 h-72 bg-accent-200 dark:bg-accent-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

        <div className="container-custom relative z-10">
          <div className="text-center space-y-6 md:space-y-8">
            {/* Main Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-gradient">企業內部管理系統</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
              提供完整的企業管理解決方案，集安全認證、權限管理、文件共享和公告發布於一身
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 md:pt-8">
              <Link
                href={ROUTES.LOGIN}
                className="btn-primary text-lg px-8 py-4 hover:scale-105 transform transition-transform duration-200"
              >
                立即登入
              </Link>
              <Link
                href="#features"
                className="btn-outline text-lg px-8 py-4 hover:scale-105 transform transition-transform duration-200"
              >
                了解更多
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-12 md:pt-16">
              <div className="space-y-2">
                <div className="text-2xl md:text-3xl font-bold text-primary-600 dark:text-primary-400">
                  100%
                </div>
                <div className="text-sm md:text-base text-slate-600 dark:text-slate-400">
                  安全保障
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl md:text-3xl font-bold text-primary-600 dark:text-primary-400">
                  24/7
                </div>
                <div className="text-sm md:text-base text-slate-600 dark:text-slate-400">
                  系統可用
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl md:text-3xl font-bold text-primary-600 dark:text-primary-400">
                  ∞
                </div>
                <div className="text-sm md:text-base text-slate-600 dark:text-slate-400">
                  可擴展性
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="container-custom">
          {/* Section Title */}
          <div className="text-center space-y-4 mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
              核心功能
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              完整的企業管理功能，幫助您高效運營業務
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="card hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{getIconEmoji(feature.icon)}</div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Benefits List */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">
                為什麼選擇我們？
              </h2>

              <div className="space-y-4">
                {[
                  { title: '企業級安全', desc: '採用行業領先的安全標準和加密技術' },
                  { title: '易於使用', desc: '直觀的用戶界面，無需培訓即可快速上手' },
                  { title: '高度定制', desc: '靈活的系統架構，支持根據需求定制功能' },
                  { title: '全天候支持', desc: '專業的技術支持團隊，解決您的任何問題' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900">
                        <span className="text-primary-600 dark:text-primary-400 font-bold">✓</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Image Placeholder */}
            <div className="h-96 rounded-2xl bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900 dark:to-secondary-900 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl">🚀</div>
                <p className="text-slate-600 dark:text-slate-300 font-semibold">
                  現代化企業管理解決方案
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-900 dark:to-primary-800 text-white">
        <div className="container-custom text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            準備好開始了嗎？
          </h2>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            加入數百家企業，使用我們的系統提升管理效率
          </p>
          <Link
            href={ROUTES.LOGIN}
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transform hover:scale-105 transition-transform duration-200"
          >
            立即登入
          </Link>
        </div>
      </section>
    </div>
  )
}
