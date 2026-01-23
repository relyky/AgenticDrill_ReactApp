import { useMemo, useCallback } from 'react'
import { useAtomValue } from 'jotai'
import { chatRoomSettingsAtom } from './atom'

interface IChatOptions {
  system_prompt: string
  user_input: string
}

interface IChatInfo {
  conversation_no: number // integer
  subject: string
  running_total_tokens: number // integer
  running_total_cost_usd: number // float
  dialogue_turn: number  // integer
}

export default function ChatRoom_Handler() {
  const { baseUrl } = useAtomValue(chatRoomSettingsAtom)

  const chatCreateAction = useCallback(async (prevState: IChatInfo | null, formData: FormData) => {
    try {
      const url = `${baseUrl}/chat/create`

      const request: IChatOptions = {
        system_prompt: formData.get('systemPrompt') as string,
        user_input: formData.get('userInput') as string,
      }

      const response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request)
      })

      // 檢查 HTTP 狀態
      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`HTTP ${response.status}: ${errorText}`)
      }

      // 解析回應
      const data:IChatInfo = await response.json()
      return data;

    } catch (error) {
      console.error('chat API 錯誤:', error)
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`)
      return null;
    }
  }, [baseUrl])

  // 回傳 handlers
  return useMemo(() =>
    ({ chatCreateAction }),
    [chatCreateAction]);
}