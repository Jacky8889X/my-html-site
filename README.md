# 企業內部管理系統 (Traycer F)

一個現代化的企業內部管理系統，提供完整的用戶認證、權限管理、文件共享和公告發布功能。

## 🚀 功能特性

- **安全認證** - 支持 OAuth 2.0 認證，保護企業數據安全
- **權限管理** - 基於角色的訪問控制 (RBAC)，靈活分配權限
- **儀表板** - 直觀的數據展示和統計分析功能
- **文件管理** - 集中管理企業文檔，方便共享和協作
- **公告系統** - 及時發布和管理企業級公告信息
- **集成擴展** - 支持第三方系統集成和 API 接口

## 🛠 技術棧

- **Next.js 14** - React 框架，支持 SSR、SSG 和 API 路由
- **TypeScript** - 類型安全的 JavaScript
- **Tailwind CSS** - 功能優先的 CSS 框架
- **App Router** - Next.js 最新的路由系統
- **ESLint & Prettier** - 代碼質量和格式化工具

## 📦 快速開始

### 系統要求

- Node.js 18+
- npm 或 yarn

### 安裝

1. 克隆本倉庫
   ```bash
   git clone <repository-url>
   cd TraycerF
   ```

2. 安裝依賴
   ```bash
   npm install
   ```

3. 配置環境變數
   ```bash
   cp .env.example .env.local
   ```
   編輯 `.env.local` 文件，填入必要的環境變數

4. 啟動開發服務器
   ```bash
   npm run dev
   ```

5. 在瀏覽器中打開 [http://localhost:3000](http://localhost:3000)

## 📝 可用命令

```bash
# 開發
npm run dev        # 啟動開發服務器 (http://localhost:3000)

# 生產
npm run build      # 構建生產版本
npm start          # 啟動生產服務器

# 代碼質量
npm run lint       # 運行 ESLint
npm run type-check # 進行 TypeScript 類型檢查
npm run format     # 使用 Prettier 格式化代碼
```

## 📂 項目結構

```
TraycerF/
├── app/                    # Next.js App Router
│   ├── (auth)/            # 認證相關路由群組
│   ├── (dashboard)/       # 儀表板路由群組
│   ├── api/               # API 路由
│   ├── layout.tsx         # 根 Layout
│   ├── page.tsx           # 首頁
│   └── globals.css        # 全局樣式
├── components/            # React 組件
│   ├── ui/               # UI 基礎組件
│   ├── layout/           # Layout 組件 (Header, Footer, Sidebar)
│   └── shared/           # 共用組件
├── lib/                   # 工具函數和配置
│   ├── utils.ts          # 通用工具函數
│   └── constants.ts      # 系統常數定義
├── types/                 # TypeScript 型別定義
│   ├── index.ts          # 型別匯出
│   └── models.ts         # 數據模型型別
├── public/               # 靜態資源
│   └── images/          # 圖片資源
├── .env.local           # 環境變數（本地，不提交）
├── .env.example         # 環境變數範例（提交到倉庫）
├── .eslintrc.json       # ESLint 配置
├── .prettierrc.js       # Prettier 配置
├── tsconfig.json        # TypeScript 配置
├── tailwind.config.ts   # Tailwind CSS 配置
├── next.config.js       # Next.js 配置
└── package.json         # 項目依賴和腳本
```

## 🔐 環境變數

查看 `.env.example` 文件了解所有可用的環境變數。關鍵變數包括：

- `NEXT_PUBLIC_APP_NAME` - 應用程式名稱
- `NEXT_PUBLIC_APP_URL` - 應用程式 URL
- `NEXTAUTH_SECRET` - NextAuth 密鑰
- `NEXTAUTH_URL` - NextAuth URL
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` - Google OAuth
- `AZURE_AD_*` - Azure AD 認證配置
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` - GitHub OAuth

## 🎨 設計系統

### 顏色系統

項目使用企業品牌顏色系統：

- **Primary (藍色)** - 主要操作和強調
- **Secondary (紫色)** - 次要操作和信息
- **Accent (粉色)** - 警告和特殊強調
- **Neutral (灰色)** - 背景和文本

### 排版

- 使用 Google Fonts Inter 作為默認字體
- 支援明亮和暗色模式
- 響應式設計支持所有設備

## 📦 依賴項

### 生產依賴
- `react@^18.2.0` - React 庫
- `react-dom@^18.2.0` - React DOM
- `next@^14.0.0` - Next.js 框架
- `clsx@^2.0.0` - 類名合併工具
- `tailwind-merge@^2.2.0` - Tailwind 類名合併

### 開發依賴
- `typescript@^5.3.0` - TypeScript
- `tailwindcss@^3.3.6` - Tailwind CSS
- `eslint@^8.54.0` - ESLint
- `prettier@^3.1.0` - Prettier
- 以及其他開發工具

## 🚀 部署

### Vercel（推薦）

最簡單的部署方式是使用 Vercel：

1. 將代碼推送到 GitHub
2. 連接 Vercel 到您的倉庫
3. Vercel 將自動構建和部署

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

## 📄 許可證

本項目採用 MIT 許可證。詳見 LICENSE 文件。

## 📧 聯繫方式

如有任何問題或建議，請聯繫我們。

---

**最後更新：** 2025-12-08
**版本：** 0.1.0

