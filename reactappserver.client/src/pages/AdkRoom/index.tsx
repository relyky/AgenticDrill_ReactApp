import { useState, useEffectEvent } from 'react'
import { Container, Typography, Button, Box, TextField, Stack, LinearProgress } from '@mui/material'

export default function AdkRoom() {
  const [responseData, setResponseData] = useState<QueryResponse | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [baseUrl, setBaseUrl] = useState<string>('http://127.0.0.1:8000')
  const [userInput, setUserInput] = useState<string>('現在時間？直接給答案。')

  const handleQueryAdk = useEffectEvent(async () => {
    try {
      const url = `${baseUrl}/query`
      const request: QueryRequest = {
        query: userInput
      };

      console.log('handleQueryAdk', { url, request });

      // call ADK query
      setLoading(true)
      setResponseData(null)
      const response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      });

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
      console.error('query API 錯誤:', error);
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`);
    } finally {
      setLoading(false)
    }
  })

  const handleHealthz = useEffectEvent(async () => {
    try {
      const url = `${baseUrl}/healthz`
      console.log('handleHealthz', { url });

      setLoading(true)
      setResponseData(null)
      const response = await fetch(url, {
        method: 'GET',
        mode: 'cors',
      });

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
      console.error('query API 錯誤:', error);
      alert(`錯誤: ${error instanceof Error ? error.message : '未知錯誤'}`);
    } finally {
      setLoading(false)
    }
  })

  return (
    <Container>
      <Typography variant='h3'>測試 Agent 通訊</Typography>

      <Stack spacing={2}>
        <TextField label='baseUrl' value={baseUrl} onChange={e => setBaseUrl(e.target.value)} />
        <TextField label='userInput' value={userInput} onChange={e => setUserInput(e.target.value)} />
        <Box>
          <Button onClick={handleHealthz} loading={loading}>健康檢查</Button>
          <Button onClick={handleQueryAdk} loading={loading}>Queyr</Button>
        </Box>

        {loading && <LinearProgress />}
      </Stack>

      <Box component="div" sx={{ whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(responseData, null, 2)}
      </Box>

    </Container>
  )
}
