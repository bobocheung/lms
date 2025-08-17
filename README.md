# 🚀 LMS 學習管理系統 - 全端技術實現

一個基於現代 Web 技術棧構建的完整學習管理系統，採用手帳風格 UI 設計，提供完整的用戶認證、課程管理、學習追蹤等功能。

## 🏗️ 技術架構

### 後端技術棧
- **PHP 8.2** - 核心後端語言
- **Slim Framework 4** - 輕量級 PHP 微框架
- **MySQL 8.0+** - 關係型資料庫
- **Eloquent ORM** - 資料庫查詢構建器
- **JWT (Firebase)** - 無狀態身份驗證
- **PHP-DI** - 依賴注入容器
- **Dotenv** - 環境變數管理

### 前端技術棧
- **React 18** - 現代化前端框架
- **TypeScript** - 類型安全的 JavaScript
- **Tailwind CSS** - 實用優先的 CSS 框架
- **React Query** - 伺服器狀態管理
- **React Router DOM** - 客戶端路由
- **React Hook Form** - 表單狀態管理
- **Axios** - HTTP 客戶端

### 開發工具與部署
- **Docker** - 容器化部署
- **Composer** - PHP 依賴管理
- **npm** - Node.js 套件管理
- **Webpack** - 前端資源打包

## 🎯 核心功能

### 用戶管理
- 用戶註冊/登入/登出
- JWT 身份驗證
- 個人資料管理
- 密碼變更

### 課程系統
- 課程創建與管理
- 分類與標籤系統
- 搜尋與篩選
- 分頁顯示

### 學習追蹤
- 課程註冊
- 學習進度追蹤
- 完成狀態管理
- 學習統計

### 文件管理
- 文件上傳
- 文件類型支援
- 安全存取控制

## 🎨 UI/UX 設計

### 手帳風格設計
- **視覺特色**：不規則線條、有機形狀、模擬紙張紋理
- **配色方案**：柔和的藍色系、米色背景、白色內容區塊
- **字體設計**：手寫風格字體 (ZCOOL KuaiLe)、繁體中文支援
- **互動效果**：輕微的縮放、旋轉、陰影變化

### 響應式設計
- 支援桌面、平板、手機等多種設備
- 流暢的動畫過渡效果
- 直觀的用戶界面

## 🚀 快速開始

### 環境需求
- PHP 8.2+
- MySQL 8.0+
- Node.js 16+
- Docker (可選)

### 後端啟動
```bash
# 使用 Docker (推薦)
./start-backend.sh

# 或手動啟動
cd backend
composer install
php -S localhost:8000 -t public
```

### 前端啟動
```bash
./start-frontend.sh

# 或手動啟動
cd frontend
npm install
npm start
```

### 資料庫設置
```bash
# 使用 Docker
docker run --name lms-mysql -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=lms -p 3306:3306 -d mysql:8.0

# 或使用 MAMP/XAMPP
```

## 📁 項目結構

```
lms/
├── backend/                 # PHP 後端
│   ├── src/
│   │   ├── Config/         # 配置類
│   │   ├── Controllers/    # 控制器
│   │   ├── Models/         # 資料模型
│   │   ├── Routes/         # 路由定義
│   │   ├── Services/       # 業務邏輯
│   │   └── Validators/     # 資料驗證
│   ├── database/           # 資料庫遷移
│   ├── public/             # 公開入口
│   └── composer.json       # PHP 依賴
├── frontend/               # React 前端
│   ├── src/
│   │   ├── components/     # 可重用組件
│   │   ├── pages/          # 頁面組件
│   │   ├── contexts/       # React Context
│   │   ├── services/       # API 服務
│   │   ├── types/          # TypeScript 類型
│   │   └── utils/          # 工具函數
│   ├── public/             # 靜態資源
│   └── package.json        # Node.js 依賴
├── docker-compose.yml      # Docker 配置
├── Dockerfile              # PHP 容器配置
└── README.md               # 項目文檔
```

## 🔧 API 端點

### 認證相關
- `POST /api/auth/login` - 用戶登入
- `POST /api/auth/register` - 用戶註冊
- `POST /api/auth/logout` - 用戶登出
- `GET /api/auth/profile` - 獲取用戶資料

### 課程相關
- `GET /api/courses` - 獲取課程列表
- `GET /api/courses/{id}` - 獲取課程詳情
- `GET /api/courses/featured` - 獲取特色課程
- `GET /api/categories` - 獲取課程分類

### 用戶相關
- `GET /api/user/profile` - 獲取用戶資料
- `PUT /api/user/profile` - 更新用戶資料
- `GET /api/user/enrolled-courses` - 獲取已註冊課程

## 🎯 技術亮點

### 1. 現代化架構
- 前後端分離架構
- RESTful API 設計
- 微服務化思維

### 2. 類型安全
- TypeScript 全棧支援
- PHP 8.2 新特性
- 完整的類型定義

### 3. 性能優化
- React Query 快取策略
- 圖片懶加載
- 代碼分割

### 4. 開發體驗
- 熱重載開發
- ESLint + Prettier
- Git 工作流程

## 🌟 學習價值

這個項目展示了：
- **全端開發技能**：從資料庫設計到前端實現
- **現代化技術棧**：使用最新的 Web 技術
- **UI/UX 設計**：手帳風格的創意實現
- **系統架構**：可擴展的後端設計
- **代碼品質**：TypeScript 類型安全

## 📝 開發日誌

- ✅ 完成基礎架構搭建
- ✅ 實現用戶認證系統
- ✅ 完成課程管理功能
- ✅ 實現手帳風格 UI
- ✅ 優化用戶體驗
- 🔄 持續改進中...

## 🤝 貢獻指南

歡迎提交 Issue 和 Pull Request！

## 📄 授權

MIT License

---

**技術棧**：PHP 8.2 + Slim + MySQL + React 18 + TypeScript + Tailwind CSS  
**設計風格**：手帳風格 UI + 響應式設計  
**部署方式**：Docker 容器化 + 傳統部署支援
