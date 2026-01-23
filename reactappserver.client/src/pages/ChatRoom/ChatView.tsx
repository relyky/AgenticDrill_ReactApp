import { useState, useMemo } from 'react'
import type { FormEvent } from 'react'
import { Box, Button, Container, OutlinedInput, Paper, Toolbar } from '@mui/material'
import { useAtomValue } from 'jotai'
import { chatRoomAtom } from './atom'
import useFormHand from './useFormHand'

interface ChatRequest {
  user_input: string
}

interface ChatResponse {
  responseText: string
  conversation_no: number
  total_tokens: number           // integer
  total_cost_usd: number         // float
  running_total_tokens: number   // integer
  running_total_cost_usd: number // float
  dialogue_turn: number          // integer
  usage?: object
  [key: string]: any
}

export default function ChatView() {
  const [responseData, setResponseData] = useState<ChatResponse | null>(null)
  const [inputText, setInputText] = useState<string>('我是John，我的興趣是寫程式尤其是 python。用一句話回應。')
  const [loading, setLoading] = useState<boolean>(false)
  // const [conversationNo, setConversationNo] = useState<number>(1)
  const [baseUrl] = useState<string>('http://127.0.0.1:8000')

  const { selectedChat } = useAtomValue(chatRoomAtom)
  const conversationNo = useMemo(() => selectedChat?.conversation_no ?? -1, [selectedChat])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const url = `${baseUrl}/chat/${conversationNo}`
      console.log('handleSubmit', { url })

      const request: ChatRequest = {
        user_input: inputText
      }

      setLoading(true)
      setResponseData(null)
      setInputText('')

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
      const data = await response.json()
      console.info('收到回應:', data)
      setResponseData(data)

    } catch (error) {
      console.error('chat API 錯誤:', error)
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      <Paper sx={{ p: 2 }} component="form" onSubmit={handleSubmit}>
        <Box typography='body2'>{`conversationNo: ${conversationNo}, baseUrl: ${baseUrl}`}</Box>

        <OutlinedInput value={inputText} onChange={e => setInputText(e.target.value)} fullWidth multiline />
        <Toolbar>
          <Box flexGrow={1} />
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Sending...' : 'Send'}
          </Button>
        </Toolbar>
      </Paper>

      <Box component="div" sx={{ whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(responseData, null, 2)}
      </Box>
    </Box>
  )
}