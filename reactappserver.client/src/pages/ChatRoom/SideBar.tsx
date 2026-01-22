import { useEffect, useEffectEvent, useState } from 'react'
import { Box } from '@mui/material'
import { useAtomValue } from 'jotai'
import { chatRoomSettingsAtom } from './atom'

interface ChatInfo {
  conversation_no: number
  subject: string
  running_total_tokens: number   // integer
  running_total_cost_usd: number // float
  dialogue_turn: number          // integer
  [key: string]: any
}

export default function SideBar() {
  const { baseUrl } = useAtomValue(chatRoomSettingsAtom)
  const [loading, setLoading] = useState<boolean>(false)
  const [chatList, setChatList] = useState<ChatInfo[]>([])

  const handleQuery = useEffectEvent(async () => {
    try {
      const url = `${baseUrl}/chat/sessions`
      console.log('handleQuery', { url })

      setLoading(true)

      const response = await fetch(url)

      // 檢查 HTTP 狀態
      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`HTTP ${response.status}: ${errorText}`)
      }

      // 解析回應
      const data = await response.json()
      console.info('收到回應:', data)
      setChatList(data)

    } catch (error) {
      console.error('chat API 錯誤:', error)
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`)
    } finally {
      setLoading(false)
    }
  })

  useEffect(() => {
    handleQuery()
  },[])

  return (
    <Box>
      <p>線上會話清單</p>
      {loading && <p>loading</p> }
      {Array.isArray(chatList) && chatList.map((c) => {
        return (
          <p key={c.conversation_no}>{c.conversation_no}. {c.subject}</p>
        )
      })}
    </Box>
  );
}
