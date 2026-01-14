import { useState, useEffectEvent } from 'react'
import { Container, Typography, Button, Box } from '@mui/material'

export default function AdkRoom()
{
  const [responseData, setResponseData] = useState<object | null>(null)

  const handleQueryAdk = useEffectEvent(async () => {
    try {
      // 準備固定測試請求（符合 RunAgentRequest 規範）
      const request = {
        query: "新北市現在時間？展示工作步驟"
      };

      console.log('發送請求3:', request);

      // call ADK query
      setResponseData(null)
      const response = await fetch('https://127.0.0.1/query', {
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
    }
  })

  return (
    <Container>
      <Typography variant='h3'>測試 Google ADK Agent 通訊</Typography>

      <Button onClick={handleQueryAdk}>Queyr</Button>

      <Box component="div" sx={{ whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(responseData, null, 2)}
      </Box>

    </Container>
  )
}
