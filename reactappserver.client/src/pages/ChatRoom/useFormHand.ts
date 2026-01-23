import { useMemo, useCallback, useEffectEvent } from 'react'
import { useSetAtom, useAtomValue } from 'jotai'
import { chatRoomAtom, chatRoomSettingsAtom } from './atom'

export interface IChatOptions {
  system_prompt: string
  user_input: string
}

export interface IChatInfo {
  conversation_no: number
  subject: string
  running_total_tokens: number   // integer
  running_total_cost_usd: number // float
  dialogue_turn: number          // integer
  [key: string]: unknown
}

export interface IChatResponse {
  responseText: string
  conversation_no: number
  total_tokens: number
  total_cost_usd: number
  running_total_tokens: number
  running_total_cost_usd: number
  dialogue_turn: number
  usage?: object
  [key: string]: unknown
}

export default function ChatRoom_Handler() {
  const { baseUrl } = useAtomValue(chatRoomSettingsAtom)
  const setter = useSetAtom(chatRoomAtom)

  const handleQuery = useEffectEvent(async () => {
    try {
      const url = `${baseUrl}/chat/sessions`
      console.log('handleQuery', { url })

      // setLoading(true)

      const response = await fetch(url)

      // 檢查 HTTP 狀態
      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`HTTP ${response.status}: ${errorText}`)
      }

      // 解析回應
      const data = await response.json()
      console.info('收到回應:', data)
      setter(s => ({ ...s, chatList: data }))

    } catch (error) {
      console.error('chat API 錯誤:', error)
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`)
    } finally {
      // setLoading(false)
    }
  })

  const handlePickChat = useEffectEvent(async (chat: IChatInfo) => {
    console.log('handlePickChat', { chat })
    setter(s => ({ ...s, selectedChat: chat, mode: 'Chatting' }))
  })

  const chatCreateAction = useEffectEvent(async (prevState: IChatInfo | null, formData: FormData) => {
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
      const newChat: IChatInfo = await response.json()

      // 並加入 chat list 並切換成 Chatting 模式
      setter(s => ({
        ...s,
        chatList: [...s.chatList, newChat],
        mode: 'Chatting',
        selectedChat: newChat
      }))

      return newChat;

    } catch (error) {
      console.error('chat API 錯誤:', error)
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`)
      return null;
    }
  })

  const setCreateMode = useCallback(() => {
    setter(s => ({ ...s, mode: 'Create', selectedChat: null }))
  }, [setter])

  const chatSubmitAction = useEffectEvent(async (prevState: IChatResponse | null, formData: FormData) => {
    try {
      const conversationNo = formData.get('conversation_no') as string
      const userInput = formData.get('user_input') as string
      const url = `${baseUrl}/chat/${conversationNo}`

      const response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ user_input: userInput })
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`HTTP ${response.status}: ${errorText}`)
      }

      const data: IChatResponse = await response.json()
      console.info('chatSubmitAction 收到回應:', data)
      return data

    } catch (error) {
      console.error('chat API 錯誤:', error)
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`)
      return null
    }
  })

  // 回傳 handlers
  return useMemo(() =>
    ({ handleQuery, handlePickChat, setCreateMode, chatCreateAction, chatSubmitAction }),
    [handleQuery, handlePickChat, setCreateMode, chatCreateAction, chatSubmitAction]);
}