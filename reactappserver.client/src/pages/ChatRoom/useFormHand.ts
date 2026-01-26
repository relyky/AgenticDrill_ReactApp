import { useMemo, useCallback, useEffectEvent } from 'react'
import { useSetAtom, useAtomValue } from 'jotai'
import { chatRoomAtom, chatRoomSettingsAtom } from './atom'
import { useEventCallback } from '@mui/material'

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
  chatHistory: { query: IChatQuery, reply: IChatResponse }[]
  [key: string]: unknown
}

export interface IChatQuery {
  conversation_no: number
  user_input: string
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

  /**
   * 查詢對話清單
   */
  const handleQuery = useEffectEvent(async () => {
    try {
      const url = `${baseUrl}/chat/sessions`
      console.log('handleQuery', url)

      // setLoading(true)
      const response = await fetch(url)

      // 檢查 HTTP 狀態
      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`HTTP ${response.status}: ${errorText}`)
      }

      // 解析回應
      const data = await response.json()
      console.info('handleQuery response:', data)
      setter(s => ({ ...s, chatList: data }))

    } catch (error) {
      console.error('handleQuery EXCEPTION! ', error)
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`)
    } finally {
      // setLoading(false)
    }
  })

  /**
   * 選取對話標的
   */
  const handlePickChat = useEffectEvent(async (chat: IChatInfo) => {
    console.log('handlePickChat', { chat })
    setter(s => ({ ...s, selectedChat: chat, mode: 'Chatting' }))
  })

  const chatCreateAction = useEffectEvent(async (prevState: IChatResponse | null, formData: FormData) => {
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

      // 解析回應: 新對話
      const newChat: IChatInfo = await response.json()

      // 送出第一次對話
      const query: IChatQuery = {
        conversation_no: newChat.conversation_no,
        user_input: request.user_input
      }
      const reply: IChatResponse = await doChatQuery(query)

      // 加入第一次對話紀錄
      newChat.chatHistory = [{ query, reply }]

      // SUCCESS: 加入 chat list 並切換成 Chatting 模式
      setter(s => ({
        ...s,
        chatList: [...s.chatList, newChat],
        mode: 'Chatting',
        selectedChat: newChat
      }))

      console.info('chatCreateAction SUCCESS', { newChat, reply })
      return reply;

    } catch (error) {
      console.error('chat API 錯誤:', error)
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`)
      return null;
    }
  })

  const setCreateMode = useCallback(() => {
    setter(s => ({ ...s, mode: 'Create', selectedChat: null }))
  }, [setter])

  const doChatQuery = useEffectEvent(async (query: IChatQuery) => {
    try {
      const url = `${baseUrl}/chat/${query.conversation_no}`

      const response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ user_input: query.user_input })
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`HTTP ${response.status}: ${errorText}`)
      }

      const reply: IChatResponse = await response.json()
      console.info('doChatQuery =>', { query, reply })
      return reply

    } catch (error) {
      console.error('doChatQuery EXCEPTION!', error)
      throw error
    }
  })

  const chatSubmitAction = useEffectEvent(async (prevState: IChatResponse | null, formData: FormData) => {
    try {
      const conversation_no = formData.get('conversation_no') as unknown as number
      const user_input = formData.get('user_input') as string
      const url = `${baseUrl}/chat/${conversation_no}`

      // 送出對話
      const query: IChatQuery = { conversation_no, user_input }
      const reply: IChatResponse = await doChatQuery(query)

      // 加入對話紀錄
      setter(s => {
        const selectedChat = s.selectedChat
        if (selectedChat != null) {

          const newSelectedChat: IChatInfo = {
            ...selectedChat,
            chatHistory: [...(selectedChat.chatHistory ?? []), { query, reply }]
          }

          return {
            ...s,
            selectedChat: newSelectedChat
          }
        } else {
          return s
        }
      })

      console.info('chatSubmitAction 收到回應:', reply)
      return reply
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