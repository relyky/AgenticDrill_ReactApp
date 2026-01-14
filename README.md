# ReactAppServer

ASP.NET Core (.NET 10) + React 19 全端 SPA 應用程式，展示現代化的前後端整合架構。

## 總方案 Agentic Drill
目的: 練習 Agentic AI 開發。共有三個專案。

### AgenticDrill_ReactApp (React App Server)
- 提供使用者介面。

- 框架: React and ASP.NET Core
- 後端: ASP.NET Core 10
- 前端: React 19

### AgenticDrill_ClaudeAgent (Claude Agent Drill)
- 提供 Agentic AI 服務。
- 用 Claude Agent SDK 實作。其 root agent 只能使用 claude models。
- 框架: Web API + Swagger UI
- 技術棧
  - python 3.14
  - claude-agent-sdk 0.1.19
  - fastapi + uvicorn

### AgenticDrill_GoogleAdk (Google ADK Drill)
- 提供 Agentic AI 服務。
- 用 Google ADK 實作。其 root agent 用 gemini models 才能發揮最大效用。
- 框架: Web API + Swagger UI
- 技術棧
  - python 3.12
  - google-adk 1.15.1
  - fastapi + uvicorn

## 專案簡介

這是一個整合 ASP.NET Core 後端與 React 前端的單頁應用程式（SPA）範本專案，採用最新的技術棧與開發實踐。專案使用 Material-UI 建構精美的使用者介面，支援明暗主題切換，並透過 React Router v7 實現流暢的頁面導航。

### 主要特色

- **全端整合**: 後端與前端無縫整合，開發環境自動代理，生產環境統一部署
- **現代化 UI**: Material-UI v7 + 自訂主題系統，支援明/暗色模式切換
- **型別安全**: 全面採用 TypeScript，提供完整的型別檢查
- **高效開發**: Vite 7 (Rolldown) 極速建置，支援 HMR 熱模組替換
- **API 規範**: OpenAPI/Swagger 文件自動生成

## 快速開始

### 環境需求

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js](https://nodejs.org/) 18+ (建議使用 LTS 版本)
- npm 或 yarn 套件管理器

### 安裝與啟動

1. **克隆專案**
   ```bash
   git clone <repository-url>
   cd ReactAppServer
   ```

2. **安裝前端依賴**
   ```bash
   cd reactappserver.client
   npm install
   cd ..
   ```

3. **信任 HTTPS 開發憑證**（首次執行）
   ```bash
   dotnet dev-certs https --trust
   ```

4. **啟動應用程式**
   ```bash
   cd ReactAppServer.Server
   dotnet run
   ```

5. **開啟瀏覽器**
   - 前端: https://localhost:52752
   - 後端 API: https://localhost:7048
   - Swagger 文件: https://localhost:7048/openapi/v1.json

應用程式啟動後，後端會自動啟動 Vite 開發伺服器，支援前端程式碼的即時更新。

## 功能特性

### 已實作功能

#### 1. SPA 整合架構
- 開發環境透過 ASP.NET Core SpaProxy 自動代理至 Vite Dev Server
- 生產環境由後端提供預建置的靜態檔案
- API 請求與靜態資源路由自動區分（`/api/*` 前綴）

#### 2. React Router v7 路由系統
- 首頁 (`/`): 歡迎頁面，展示專案資訊
- 天氣預報 (`/weather`): 示範從後端 API 取得資料並顯示

#### 3. Material-UI 主題系統
- 自訂色彩配置（主色: 紫色 #780266 / 次要色: 金色 #E7C056）
- 明/暗主題模式切換
- 中文本地化（繁體中文）
- 響應式導航列

#### 4. API 端點
- `GET /api/weatherforecast`: 取得隨機天氣預報資料
- `GET /healthz`: 健康檢查端點

#### 5. 開發體驗
- TypeScript 型別檢查
- ESLint 程式碼檢查
- 熱模組替換（HMR）
- HTTPS 開發憑證自動管理

## 技術棧

### 後端

| 技術 | 版本 | 說明 |
|-----|------|------|
| ASP.NET Core | 10.0 | Web API 框架 |
| C# | 13.0 | 程式語言 |
| OpenAPI | 10.0.1 | API 文件生成 |

### 前端

| 技術 | 版本 | 說明 |
|-----|------|------|
| React | 19.2.0 | UI 框架 |
| TypeScript | 5.9.3 | 型別檢查 |
| Vite | 7.2.5 | 建置工具（Rolldown 變體） |
| React Router | 7.11.0 | 路由管理（Data Mode） |
| Material-UI | 7.3.6 | UI 元件庫 |
| Emotion | 11.14.0 | CSS-in-JS |
| ESLint | 9.39.1 | 程式碼檢查 |

## 專案結構

```
ReactAppServer/
├── ReactAppServer.Server/          # 後端專案
│   ├── Controllers/                # API 控制器
│   ├── Program.cs                  # 應用程式進入點
│   └── appsettings.json            # 配置檔
│
├── reactappserver.client/          # 前端專案
│   ├── src/
│   │   ├── pages/                  # 頁面元件
│   │   │   ├── home/               # 首頁
│   │   │   └── Weather/            # 天氣頁面
│   │   ├── layout/                 # 布局元件
│   │   │   └── MainLayout.tsx      # 主布局（導航列）
│   │   ├── App.tsx                 # 根元件（主題設定）
│   │   └── router.ts               # 路由配置
│   ├── vite.config.ts              # Vite 配置
│   └── package.json                # npm 依賴
│
└── .claude/                        # Claude Code 設定
```

## 開發指南

### 開發指令

#### 全端開發（推薦）

```bash
# 從 ReactAppServer.Server/ 執行
dotnet run
```

這個指令會：
1. 啟動後端 API 伺服器 (https://localhost:7048)
2. 自動啟動 Vite 開發伺服器 (https://localhost:52752)
3. 啟用前端程式碼熱更新（HMR）

#### 僅前端開發

```bash
# 從 reactappserver.client/ 執行
npm run dev      # 啟動開發伺服器
npm run build    # 建置生產版本
npm run lint     # 執行 ESLint 檢查
npm run preview  # 預覽生產建置
```

#### 後端獨立開發

```bash
# 從 ReactAppServer.Server/ 執行
dotnet build     # 建置專案
dotnet test      # 執行測試（尚未實作）
```

### 新增功能

#### 新增前端頁面

1. 在 `src/pages/` 建立新資料夾（例如 `about/`）
2. 建立 `index.tsx` 元件檔案
3. 在 `src/router.ts` 註冊路由
4. （可選）在 `MainLayout.tsx` 新增導航連結

範例:
```typescript
// src/pages/about/index.tsx
export default function About() {
  return <Container><h1>關於我們</h1></Container>;
}

// src/router.ts
import About from './pages/about';
// ... 在 children 陣列中加入:
{ path: 'about', Component: About }
```

#### 新增後端 API

1. 在 `Controllers/` 資料夾建立新控制器
2. 加上 `[ApiController]` 與 `[Route("api/[controller]")]` 屬性
3. 實作端點方法

範例:
```csharp
// Controllers/ProductController.cs
[ApiController]
[Route("api/[controller]")]
public class ProductController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(new[] { "Product1", "Product2" });
    }
}
```

## API 文件

### 端點總覽

#### Weather Forecast API

**取得天氣預報**
```http
GET /api/weatherforecast
```

回應範例:
```json
[
  {
    "date": "2026-01-03",
    "temperatureC": 15,
    "temperatureF": 58,
    "summary": "Mild"
  }
]
```

#### Health Check API

**健康檢查**
```http
GET /healthz
```

回應: `Healthy` (HTTP 200)

### 使用 Swagger 文件

開發環境可透過以下方式查看完整 API 文件：

1. 啟動應用程式: `dotnet run`
2. 訪問 OpenAPI JSON: https://localhost:7048/openapi/v1.json
3. 使用任何 Swagger UI 工具（如 [Swagger Editor](https://editor.swagger.io/)）載入文件

## 部署

### 建置生產版本

```bash
# 從根目錄執行
dotnet publish -c Release -o ./publish
```

建置流程會：
1. 編譯前端 TypeScript → JavaScript
2. 使用 Vite 打包前端資源 → `dist/`
3. 複製前端建置物至後端 `wwwroot/`
4. 編譯後端並輸出至 `./publish/`

### 生產環境配置

#### 環境變數

| 變數名稱 | 說明 | 範例值 |
|---------|------|--------|
| `ASPNETCORE_ENVIRONMENT` | 執行環境 | `Production` |
| `ASPNETCORE_URLS` | 伺服器監聽位址 | `https://+:443;http://+:80` |

#### appsettings.json 範例

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

### 部署至 IIS

1. 安裝 [.NET 10 Hosting Bundle](https://dotnet.microsoft.com/download/dotnet/10.0)
2. 建立 IIS 網站並指向 `./publish/` 資料夾
3. 設定應用程式集區為「無受控程式碼」
4. 確保應用程式集區身分有資料夾讀取權限

### 部署至 Docker

```dockerfile
# Dockerfile 範例（專案根目錄）
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 80
EXPOSE 443

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
# 複製專案檔並還原依賴
WORKDIR /src
COPY ["ReactAppServer.Server/ReactAppServer.Server.csproj", "ReactAppServer.Server/"]
COPY ["reactappserver.client/reactappserver.client.esproj", "reactappserver.client/"]
RUN dotnet restore "ReactAppServer.Server/ReactAppServer.Server.csproj"

# 安裝 Node.js（建置前端需要）
RUN apt-get update && apt-get install -y nodejs npm

# 複製所有檔案並建置
COPY . .
WORKDIR "/src/ReactAppServer.Server"
RUN dotnet publish "ReactAppServer.Server.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "ReactAppServer.Server.dll"]
```

## 疑難排解

### 常見問題

#### 1. Vite 開發伺服器無法啟動

**現象**: 瀏覽器顯示連線錯誤或後端日誌顯示代理失敗

**解決方式**:
```bash
# 手動啟動前端
cd reactappserver.client
npm install  # 確保依賴已安裝
npm run dev
```

#### 2. HTTPS 憑證不受信任

**現象**: 瀏覽器顯示「您的連線不是私人連線」警告

**解決方式**:
```bash
# 清除並重新產生憑證
dotnet dev-certs https --clean
dotnet dev-certs https --trust
```

#### 3. API 請求回傳 404

**檢查項目**:
- 確認控制器類別有 `[ApiController]` 屬性
- 確認路由屬性格式: `[Route("api/[controller]")]`
- 確認方法有 HTTP 動詞屬性（如 `[HttpGet]`）
- 前端請求路徑包含 `/api/` 前綴

#### 4. 熱更新（HMR）無法運作

**解決方式**:
1. 確認在 `reactappserver.client/` 資料夾執行 `npm run dev`
2. 檢查 Vite 配置檔 (`vite.config.ts`) 無語法錯誤
3. 重新啟動開發伺服器

#### 5. TypeScript 編譯錯誤

**解決方式**:
```bash
# 清除建置快取
cd reactappserver.client
rm -rf node_modules dist
npm install
npm run build
```

## 貢獻指南

歡迎提交 Issue 回報問題或建議新功能。若要貢獻程式碼，請遵循以下步驟：

1. Fork 本專案
2. 建立功能分支: `git checkout -b feature/your-feature`
3. 提交變更: `git commit -m 'Add some feature'`
4. 推送分支: `git push origin feature/your-feature`
5. 建立 Pull Request

### 程式碼規範

- **前端**: 遵循 ESLint 規則，執行 `npm run lint` 檢查
- **後端**: 遵循 C# 編碼慣例，使用 4 空格縮排
- **提交訊息**: 使用清晰的描述性訊息（中文或英文）

## 授權

本專案採用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 相關資源

- [ASP.NET Core 文件](https://docs.microsoft.com/aspnet/core)
- [React 官方文件](https://react.dev)
- [Material-UI 文件](https://mui.com)
- [Vite 文件](https://vitejs.dev)
- [React Router 文件](https://reactrouter.com)

## 聯絡方式

如有問題或建議，歡迎透過以下方式聯繫：

- 建立 [Issue](https://github.com/yourusername/ReactAppServer/issues)
- Email: your.email@example.com

---

**專案版本**: 0.0.0
**最後更新**: 2026-01-02
