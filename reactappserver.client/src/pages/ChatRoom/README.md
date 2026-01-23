# ChatRoom 模組

AI 聊天室功能模組，提供多會話管理與即時對話介面。

## 架構概覽

```
ChatRoom/
├── index.tsx          # 主佈局（Drawer + 內容區）
├── atom.ts            # Jotai 狀態管理
├── useFormHand.ts     # 業務邏輯 Hook
├── Sidebar.tsx        # 側邊欄（會話清單）
├── ChatView.tsx       # 聊天對話視圖
├── ChatCreateView.tsx # 建立新對話視圖
└── SettingsView.tsx   # 設定視圖（待實作）
```

## 狀態管理

使用 **Jotai** 進行狀態管理，定義於 `atom.ts`：

| Atom | 用途 |
|------|------|
| `chatRoomAtom` | 業務狀態：模式、會話清單、當前選中會話 |
| `chatRoomSettingsAtom` | 設定：API baseUrl |

### 模式切換

```typescript
type Mode = 'Chatting' | 'Create' | 'Settings'
```

- **Create**: 建立新對話（預設）
- **Chatting**: 進行對話
- **Settings**: 設定頁面

## 元件職責

### index.tsx
主要佈局元件，使用 MUI `Drawer` 實現可收合側邊欄，根據 `mode` 狀態渲染對應視圖。

### Sidebar.tsx
- 顯示會話清單
- 點擊會話切換至 Chatting 模式
- 「新的對話」按鈕切換至 Create 模式

### ChatCreateView.tsx
- 使用 React 19 `useActionState` 處理表單
- 欄位：`systemPrompt`、`userInput`
- 提交後自動切換至 Chatting 模式

### ChatView.tsx
- 使用 React 19 `useActionState` 處理表單（與 ChatCreateView 統一模式）
- 發送訊息至 `/chat/{conversation_no}`
- 顯示 AI 回應與 token 使用統計

### useFormHand.ts
業務邏輯集中處理：

| Handler | 功能 |
|---------|------|
| `handleQuery` | 查詢會話清單 (`GET /chat/sessions`) |
| `handlePickChat` | 選擇會話 |
| `chatCreateAction` | 建立新會話 (`POST /chat/create`) |
| `chatSubmitAction` | 發送訊息 (`POST /chat/{conversation_no}`) |
| `setCreateMode` | 切換至建立模式 |

## API 端點

預設 baseUrl: `http://127.0.0.1:8000`

| 方法 | 端點 | 說明 |
|------|------|------|
| GET | `/chat/sessions` | 取得會話清單 |
| POST | `/chat/create` | 建立新會話 |
| POST | `/chat/{conversation_no}` | 發送訊息 |

## 資料結構

```typescript
// 會話資訊
interface IChatInfo {
  conversation_no: number
  subject: string
  running_total_tokens: number
  running_total_cost_usd: number
  dialogue_turn: number
}

// 建立會話請求
interface IChatOptions {
  system_prompt: string
  user_input: string
}

// 聊天回應
interface IChatResponse {
  responseText: string
  conversation_no: number
  total_tokens: number
  total_cost_usd: number
  running_total_tokens: number
  running_total_cost_usd: number
  dialogue_turn: number
  usage?: object
}
```

## 表單模式

本模組統一採用 React 19 `useActionState` 處理表單提交：

```typescript
const [state, formAction, isPending] = useActionState(handler.xxxAction, null)

<form action={formAction}>
  <input name="field_name" />
  <Button type="submit" loading={isPending}>Send</Button>
</form>
```

優點：
- 內建 `isPending` 狀態，無需手動管理 loading
- 表單資料透過 `FormData` 自動收集
- 與 React Server Components 相容

## 待辦事項

- [ ] SettingsView 功能實作
- [ ] 對話歷史記錄顯示
- [ ] Markdown 渲染支援
- [ ] 錯誤處理優化
