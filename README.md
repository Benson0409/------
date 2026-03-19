# 愛兒家專業保母 (Aieerjia Professional Childcare)

一個為專業保母服務量身打造的現代化、響應式官方網站。本專案旨在提供家長一個溫馨、透明且資訊豐富的平台，了解各項育兒服務與環境。

## 🌟 核心特色

- **現代化設計**：採用精緻的配色方案與優雅的字體，提供溫馨且專業的第一印象。
- **響應式佈局**：完美適配桌機、平板與行動裝置，確保家長在任何設備上都能獲得最佳體驗。
- **智慧導覽列**：具備動態滾動偵測，向下滑動時自動隱藏以增加閱讀空間，停止滑動或向上滑動時則自動顯示。
- **成長足跡記錄**：整合活動精選圖庫，讓家長能隨時回顧孩子的精彩瞬間。
- **活動詳情頁面**：精細的活動詳情展示，包含活動亮點、照片牆與家長心得。
- **效能優化**：利用 Vite 建構工具與模組化 CSS 架構，確保網頁載入迅速且具備良好的可維護性。

## 🛠 關鍵技術

- **前端框架**：[React 18](https://reactjs.org/)
- **建構工具**：[Vite](https://vitejs.dev/)
- **樣式管理**：Vanilla CSS (模組化設計)
- **動畫效果**：CSS Keyframes & Web Animations API
- **圖標庫**：Google Material Symbols

## 📁 專案架構

本專案採用元件化結構，確保程式碼的可讀性與可維護性：

```text
src/
├── components/          # React 元件目錄
│   ├── Header.jsx       # 導覽列（含隱藏邏輯）
│   ├── Hero.jsx         # 首頁主視覺
│   ├── WhyUs.jsx        # 親師團隊介紹
│   ├── Gallery.jsx      # 活動足跡圖庫
│   ├── ActivityDetail.jsx # 活動詳情頁面
│   ├── Footer.jsx       # 頁尾資訊
│   └── *.css            # 各元件專屬樣式檔案
├── App.jsx              # 應用程式主入口與路由邏輯
├── App.css              # 全域佈局與載入動畫樣式
├── index.css            # 設計系統與基礎樣式設定 (CSS Variables)
└── main.jsx             # React 渲染入口
```

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 啟動開發伺服器

```bash
npm run dev
```

### 建立生產版本

```bash
npm run build
```

---

*本專案由 Antigravity 協助設計與開發。*
