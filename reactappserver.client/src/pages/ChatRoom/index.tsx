import { useState } from 'react'
import type { FormEvent } from 'react'
import { Box, Button, Container, OutlinedInput, Paper, Toolbar } from '@mui/material'

interface ChatRequest {
  userInput: string
}

interface ChatResponse {
  responseText: string
}

export default function ChatRoom() {
  const [responseData, setResponseData] = useState<ChatResponse | null>(null)
  const [inputText, setInputText] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [baseUrl, setBaseUrl] = useState<string>('http://127.0.0.1:8000')

  return (
    <Container>
      <Paper sx={{ p: 2, mx: 'auto', width: 600 }}
        component='form' onSubmit={handleSubmit}
      >
        <OutlinedInput value={inputText} onChange={e => setInputText(e.target.value)} fullWidth multiline  />
        <Toolbar>
          <Box flexGrow={1} />
          <Button type='submit' variant='contained' loading={loading}>Send</Button>
        </Toolbar>
      </Paper>

      <Box component="div" sx={{ whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(responseData, null, 2)}
      </Box>
    </Container>
  )

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const url = `${baseUrl}/chat`
      console.log('handleSubmit', { url });

      const request: ChatRequest = {
        userInput: inputText
      }

      setLoading(true)
      setResponseData(null)
      setInputText('');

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
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      // 解析回應
      const data = await response.json();
      console.info('收到回應:', data);
      setResponseData(data)

    } catch (error) {
      console.error('chat API 錯誤:', error);
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`);
    } finally {
      setLoading(false)
    }

  }
}