# CLAUDE.md

本檔案提供 Claude Code (claude.ai/code) 在此專案中工作時的指引。

## 專案概述

ASP.NET Core (.NET 10) + React 19 全端應用程式，採用 SPA 代理模式。後端在生產環境提供前端靜態檔案，在開發環境代理至 Vite 開發伺服器。

## 文件導航

### 專案文件索引

本專案有兩份核心文件，職責分工如下：

- **CLAUDE.md**（本文件）：AI 協作上下文、架構決策、開發規範、技術細節
- **README.md**：專案簡介、快速開始、功能說明、使用指南

### 文件使用時機

- **開發新功能時** → 先閱讀本文件（CLAUDE.md）了解架構模式與設計規範
- **首次接觸專案** → 先閱讀 README.md 快速理解專案目的與使用方式
- **部署與維運** → 參考 README.md 的部署指南與環境配置
- **了解設計決策** → 參考本文件的「設計決策與考量」章節

---

## 目錄結構

```
ReactAppServer/
├── ReactAppServer.Server/          # .NET 10 後端
│   ├── Controllers/
│   │   └── WeatherForecastController.cs  # API 控制器範例
│   ├── Program.cs                  # 應用程式進入點
│   ├── appsettings.json            # 應用程式配置
│   └── ReactAppServer.Server.csproj
│
├── reactappserver.client/          # React 19 前端
│   ├── src/
│   │   ├── pages/                  # 功能頁面（功能導向組織）
│   │   │   ├── home/
│   │   │   │   └── index.tsx       # 首頁
│   │   │   └── Weather/
│   │   │       └── index.tsx       # 天氣預報頁面
│   │   ├── layout/
│   │   │   └── MainLayout.tsx      # 根布局（AppBar + Outlet）
│   │   ├── router.ts               # React Router 路由定義
│   │   ├── App.tsx                 # 根元件（主題提供者）
│   │   └── main.tsx                # 應用程式進入點
│   ├── vite.config.ts              # Vite 配置
│   ├── eslint.config.js            # ESLint 配置
│   ├── tsconfig.json               # TypeScript 配置
│   ├── package.json                # npm 套件配置
│   └── reactappserver.client.esproj  # MSBuild 整合專案檔
│
└── .claude/                        # Claude Code 設定
    └── commands/                   # 自訂指令
        └── do-write-claude-readme-md.md
```

## 架構骨架

### 後端架構 (`ReactAppServer.Server/`)

#### 技術棧
- **框架**: ASP.NET Core (.NET 10) Web API
- **架構模式**: Minimal API + Controllers 混合模式
- **核心套件**:
  - `Microsoft.AspNetCore.OpenApi` 10.0.1 - OpenAPI/Swagger 文件生成
  - `Microsoft.AspNetCore.SpaProxy` 10.* - SPA 開發代理

#### 應用程式進入點 (`Program.cs`)

```csharp
var builder = WebApplication.CreateBuilder(args);

// 服務註冊
builder.Services.AddControllers();        // Controllers 支援
builder.Services.AddOpenApi();           // OpenAPI 文件
builder.Services.AddHealthChecks();      // 健康檢查

var app = builder.Build();

// 靜態檔案支援
app.UseDefaultFiles();                   // 預設檔案（index.html）
app.MapStaticAssets();                   // 靜態資源映射

// 開發環境特定功能
if (app.Environment.IsDevelopment()) {
    app.MapOpenApi();                    // OpenAPI 端點
}

// 中介軟體管線
app.UseHttpsRedirection();               // HTTPS 重新導向
app.UseAuthorization();                  // 授權

// 端點映射
app.MapHealthChecks("/healthz");         // 健康檢查端點
app.MapControllers();                    // API 控制器
app.MapFallbackToFile("/index.html");    // SPA 路由回退

app.Run();
```

#### SPA 代理機制

開發環境設定（`ReactAppServer.Server.csproj`）:
```xml
<SpaRoot>..\reactappserver.client</SpaRoot>
<SpaProxyLaunchCommand>npm run dev</SpaProxyLaunchCommand>
<SpaProxyServerUrl>https://localhost:52752</SpaProxyServerUrl>
```

**運作流程**:
1. 後端啟動時自動執行 `npm run dev` 啟動 Vite Dev Server
2. 前端請求透過後端代理至 Vite Dev Server (52752)
3. API 請求由後端 Controllers 處理 (7048)

#### API 端點設計

**控制器路由模式**: `[Route("api/[controller]")]`

範例: `WeatherForecastController.cs:6`
```csharp
[ApiController]
[Route("api/[controller]")]  // 路由: /api/weatherforecast
public class WeatherForecastController : ControllerBase { }
```

**現有端點**:
- `GET /api/weatherforecast` - 取得天氣預報資料
- `GET /healthz` - 健康檢查

---

### 前端架構 (`reactappserver.client/`)

#### 技術棧

- **核心框架**: React 19.2.0
- **語言**: TypeScript 5.9.3
- **建置工具**: Vite 7.2.5 (使用 Rolldown 變體)
- **路由**: React Router v7.11.0 (Data Mode)
- **UI 框架**: Material-UI v7.3.6
- **CSS-in-JS**: Emotion (@emotion/react, @emotion/styled)
- **程式碼檢查**: ESLint 9.39.1 + TypeScript ESLint
- **字型**: Roboto (@fontsource/roboto)

#### 路由系統

**路由模式**: React Router v7 Data Mode (`createBrowserRouter`)

檔案位置: `src/router.ts`

```typescript
export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,          // 根布局
    children: [
      { index: true, Component: Home },        // 首頁
      { path: 'weather', Component: Weather }, // 天氣頁面
    ],
  },
]);
```

**路由結構**:
```
/ (MainLayout)
├── / (index)          → Home (首頁)
└── /weather           → Weather (天氣預報)
```

**布局層級**: 使用 `MainLayout` 作為根布局，包含：
- AppBar (導航列)
- 主題切換按鈕
- Outlet (子路由渲染區)

#### 頁面組織原則

**功能導向資料夾結構** (`src/pages/`):
```
pages/
├── home/
│   └── index.tsx        # 首頁元件
└── Weather/
    └── index.tsx        # 天氣頁面元件
```

**組織規則**:
- 每個功能使用獨立資料夾（小寫或 PascalCase）
- 主元件命名為 `index.tsx`（簡化 import）
- 若有子元件，放在同一資料夾內

#### 主題系統

**設定位置**: `src/App.tsx:10-30`

```typescript
const customTheme = createTheme(
  {
    typography: {
      htmlFontSize: 12,  // 基準字體大小（預設: 16px）
    },
    colorSchemes: { light: true, dark: true }, // 雙主題模式
    cssVariables: {
      colorSchemeSelector: 'class'  // 使用 class 切換主題
    },
    palette: {
      primary: { main: '#780266' },    // 紫色
      secondary: {
        main: '#E7C056',               // 金色
        contrastText: '#FFFFF0'        // 象牙白
      },
      mode: 'light',                   // 預設模式
    },
  },
  zhTW // 中文本地化
);
```

**主題切換機制** (`src/layout/MainLayout.tsx:7-11`):
```typescript
const { mode, setMode } = useColorScheme();

const toggleColorMode = () => {
  setMode(mode === 'light' ? 'dark' : 'light');
};
```

**關鍵設計決策**:
- 使用 `cssVariables` + `colorSchemeSelector: 'class'` 實現無閃爍主題切換
- 自訂主色與次要色配合品牌視覺
- 整合 Material-UI 中文語系 (`zhTW`)

#### 開發工具配置

**Vite 配置** (`vite.config.ts`):

1. **HTTPS 開發憑證自動生成**:
```typescript
// Windows: APPDATA/ASP.NET/https
// Unix: ~/.aspnet/https
if (!fs.existsSync(certFilePath) || !fs.existsSync(keyFilePath)) {
  child_process.spawnSync('dotnet', [
    'dev-certs', 'https',
    '--export-path', certFilePath,
    '--format', 'Pem',
    '--no-password',
  ]);
}
```

2. **API 代理配置**:
```typescript
server: {
  proxy: {
    '^/api/(\\w+)': {
      target: env.ASPNETCORE_HTTPS_PORT
        ? `https://localhost:${env.ASPNETCORE_HTTPS_PORT}`
        : 'https://localhost:7048',
      secure: false
    }
  },
  port: parseInt(env.DEV_SERVER_PORT || '52752'),
}
```

3. **路徑別名**:
```typescript
resolve: {
  alias: {
    '@': fileURLToPath(new URL('./src', import.meta.url))
  }
}
```

**ESLint 配置** (`eslint.config.js`):
- TypeScript ESLint 推薦規則
- React Hooks 檢查
- React Refresh 支援
- 忽略 `dist/` 目錄

---

## 核心整合流程

### 開發環境資料流

```
用戶瀏覽器
    ↓ HTTPS (52752)
Vite Dev Server
    ↓ /api/* 代理
後端 API Server (7048)
    ↓ Controllers
業務邏輯 / 資料存取
```

### 生產環境資料流

```
用戶瀏覽器
    ↓ HTTPS
後端 API Server
    ├→ /api/* → Controllers → 業務邏輯
    └→ /* → wwwroot/ (靜態檔案)
```

### 建置流程

1. **前端建置** (`npm run build`):
   - TypeScript 編譯 (`tsc -b`)
   - Vite 打包 → `dist/`

2. **後端建置** (`dotnet build`):
   - 透過 `.esproj` 參考自動觸發前端建置
   - 將 `dist/` 複製至 `wwwroot/`
   - 編譯 .NET 專案

---

## 設計決策與考量

### 為何選擇 React Router v7 Data Mode？

- **類型安全**: TypeScript 完整支援
- **巢狀路由**: 與 Material-UI 布局完美整合
- **未來擴展性**: 支援 Loader/Action 模式（SSR、資料預載）

### 為何使用 Rolldown-Vite？

`package.json:34`: `"vite": "npm:rolldown-vite@7.2.5"`

- Rolldown 是 Vite 團隊的下世代打包器
- 使用 Rust 實現，效能更優
- 完全相容 Vite API

### 為何使用 Material-UI？

- 完整的 TypeScript 型別支援
- 內建主題系統（明/暗模式）
- 豐富的元件庫（AppBar、Table、Button 等）
- 良好的中文語系支援

### API 路由設計哲學

- 使用 `/api/*` 前綴與前端路由區隔
- 避免路由衝突（SPA fallback 僅處理非 `/api/` 請求）
- 清晰的職責分離

---

## 開發規範

### 檔案命名規範

- **React 元件**: PascalCase (`MainLayout.tsx`, `Weather/index.tsx`)
- **工具函式**: camelCase (`router.ts`)
- **設定檔**: kebab-case (`vite.config.ts`, `eslint.config.js`)

### 編碼風格

- **縮排**: 2 空格
- **引號**: 單引號（JavaScript/TypeScript）
- **分號**: 必須使用
- **TypeScript**: 嚴格模式 (`strict: true`)

### 新增功能的標準流程

#### 前端新增頁面

1. 在 `src/pages/` 建立功能資料夾
2. 建立 `index.tsx` 主元件
3. 在 `src/router.ts` 註冊路由
4. （可選）在 `MainLayout.tsx` 新增導航連結

範例:
```typescript
// 1. src/pages/about/index.tsx
export default function About() {
  return <div>關於我們</div>;
}

// 2. src/router.ts
import About from './pages/about';
// ...
{ path: 'about', Component: About }

// 3. src/layout/MainLayout.tsx
<Button component={NavLink} to="/about">關於</Button>
```

#### 後端新增 API

1. 在 `Controllers/` 建立新控制器
2. 繼承 `ControllerBase`
3. 加上 `[ApiController]` 與 `[Route("api/[controller]")]`
4. 實作端點方法

範例:
```csharp
// Controllers/ProductController.cs
[ApiController]
[Route("api/[controller]")]
public class ProductController : ControllerBase
{
    [HttpGet]
    public IEnumerable<Product> GetAll() { }
}
```

---

## 開發指令

### 全端開發

```bash
# 從 ReactAppServer.Server/ 啟動
dotnet run
```

**效果**:
- 啟動後端 API (7048)
- 自動啟動 Vite Dev Server (52752)
- 支援 HMR (Hot Module Replacement)

### 僅前端開發

```bash
# 從 reactappserver.client/ 執行
npm run dev      # 啟動開發伺服器
npm run build    # TypeScript 編譯 + Vite 建置
npm run lint     # ESLint 檢查
npm run preview  # 預覽生產建置
```

### 後端獨立開發

```bash
# 從根目錄或 ReactAppServer.Server/ 執行
dotnet build     # 建置專案（包含前端）
dotnet test      # 執行測試（TODO: 尚未實作）
```

---

## 環境配置

### 環境變數

| 變數名稱 | 用途 | 預設值 | 設定位置 |
|---------|------|--------|---------|
| `ASPNETCORE_HTTPS_PORT` | 後端 HTTPS 連接埠 | 7048 | vite.config.ts |
| `DEV_SERVER_PORT` | Vite 開發伺服器連接埠 | 52752 | vite.config.ts |
| `APPDATA` (Windows) | 開發憑證路徑 | - | vite.config.ts |
| `HOME` (Unix) | 開發憑證路徑 | - | vite.config.ts |

### 連接埠配置

- **前端開發伺服器**: `https://localhost:52752`
- **後端 API**: `https://localhost:7048`
- **健康檢查**: `https://localhost:7048/healthz`
- **OpenAPI 文件** (開發環境): `https://localhost:7048/openapi/v1.json`

---

## 依賴關係

### 後端關鍵套件

| 套件 | 版本 | 用途 | 備註 |
|-----|------|------|------|
| Microsoft.AspNetCore.OpenApi | 10.0.1 | OpenAPI 文件生成 | 僅開發環境 |
| Microsoft.AspNetCore.SpaProxy | 10.* | SPA 開發代理 | 自動管理 Vite Dev Server |

### 前端關鍵套件

| 套件 | 版本 | 用途 | 備註 |
|-----|------|------|------|
| react | 19.2.0 | UI 框架 | 最新穩定版 |
| react-router | 7.11.0 | 路由管理 | Data Mode |
| @mui/material | 7.3.6 | UI 元件庫 | 含主題系統 |
| @emotion/react | 11.14.0 | CSS-in-JS | Material-UI 依賴 |
| vite | 7.2.5 (rolldown-vite) | 建置工具 | Rolldown 變體 |
| typescript | ~5.9.3 | 型別檢查 | 鎖定次版本 |
| eslint | 9.39.1 | 程式碼檢查 | Flat Config |

**版本鎖定原因**:
- TypeScript `~5.9.3`: 避免型別系統破壞性變更
- Vite 使用 Rolldown 變體: 效能優化

---

## 已知問題與技術債

### 尚未實作功能

- [ ] 單元測試框架（前端: Vitest / 後端: xUnit）
- [ ] E2E 測試（Playwright）
- [ ] CI/CD 管線
- [ ] 環境變數管理（.env 檔案）
- [ ] 錯誤邊界處理（React Error Boundary）
- [ ] API 錯誤處理中介軟體

### 需要改進的部分

- **天氣頁面**: 硬編碼 1 秒延遲（`Weather/index.tsx:89`），應移除
- **型別定義**: `Forecast` 介面應共享（前後端）
- **API 回應格式**: 缺少統一的回應包裝（成功/錯誤）

---

## 疑難排解

### 常見問題

#### 1. Vite Dev Server 未啟動

**現象**: 前端無法載入，後端顯示代理錯誤

**解決方式**:
```bash
# 手動啟動前端
cd reactappserver.client
npm install
npm run dev
```

#### 2. HTTPS 憑證錯誤

**現象**: 瀏覽器顯示憑證無效

**解決方式**:
```bash
# 重新產生憑證
dotnet dev-certs https --clean
dotnet dev-certs https --trust
```

#### 3. API 請求 404

**檢查清單**:
- 確認路由格式為 `/api/[controller名稱]`
- 確認控制器有 `[Route("api/[controller]")]`
- 確認方法有 HTTP 動詞屬性（`[HttpGet]` 等）

---

## 擴充與最佳實踐

### 建議的專案擴充方向

1. **狀態管理**: 若頁面複雜度增加，考慮引入 Zustand 或 Redux Toolkit
2. **表單處理**: 使用 React Hook Form + Zod 驗證
3. **API 客戶端**: 封裝 fetch 為可重用的 API 服務層
4. **錯誤處理**: 實作全域錯誤邊界與 API 錯誤攔截器

### 效能優化建議

- 使用 React.lazy() 實現路由層級程式碼分割
- Material-UI 元件按需載入（已預設支援）
- API 回應加入快取機制
- 考慮使用 React Query 管理伺服器狀態

---

## 參考資源

- [ASP.NET Core SPA 整合](https://aka.ms/jspsintegrationreact)
- [React Router v7 文件](https://reactrouter.com)
- [Material-UI 文件](https://mui.com)
- [Vite 文件](https://vitejs.dev)
