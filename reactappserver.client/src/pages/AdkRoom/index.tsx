import { useState, useEffectEvent } from 'react'
import { Container, Typography, Button, Box, TextField, LinearProgress, Toolbar, IconButton, List, ListItem, CircularProgress, OutlinedInput, Paper } from '@mui/material'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';

interface QueryResponse {
  responseText?: string;
  session_id?: string;
  usage?: object;
  total_cost_use: number;
  error?: string;

  [key: string]: unknown;
}

export default function AdkRoom() {
  const [responseData, setResponseData] = useState<QueryResponse | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [baseUrl, setBaseUrl] = useState<string>('http://127.0.0.1:8000')
  const [files, setFiles] = useState<File[]>([]);

  // 自 responseData 摘除 responseText 欄位。
  const { responseText, ...responseRest } = responseData || {};

  const handleSubmit = useEffectEvent(async (event: React.FormEvent<HTMLFormElement>) => {
    try {
      event.preventDefault();

      const url = `${baseUrl}/query`

      console.log('handleSubmit', { url });

      setLoading(true)
      setResponseData(null)

      const formData = new FormData(event.currentTarget);
      // 獲取 TextField 的文字 (name="prompt")
      // 將本地狀態中的 files 逐一加入 FormData
      files.forEach((file) => {
        formData.append('files', file);
      });

      const response = await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: formData, // fetch 會自動處理 Boundary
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

  // 處理檔案選取
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFiles([...files, ...Array.from(event.target.files)]);
    }
  };

  // 移除特定檔案
  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  return (
    <Container>
      <Typography variant='h4'>測試 Agent 提問</Typography>

      <Toolbar disableGutters sx={{ mb: 2 }}>
        <OutlinedInput placeholder='base url' size='small'
          value={baseUrl} onChange={e => setBaseUrl(e.target.value)} />
        <Button onClick={handleHealthz} loading={loading}>健康檢查</Button>
      </Toolbar>

      <form onSubmit={handleSubmit}>
        {/* 文字提問區 */}
        <TextField multiline rows={3} variant="outlined" fullWidth sx={{ mb: 2 }}
          label="提問" name="userInput" defaultValue="現在時間？直接給答案。" required
          disabled={loading}
        />

        {/* 檔案上傳按鈕 */}
        <Box display='flex' gap={2} alignItems='center'>
          <Button component="label" variant="outlined"
            startIcon={<CloudUploadIcon />}
            disabled={loading}>
            選擇附檔
            <input type="file" hidden multiple onChange={handleFileChange} />
          </Button>
          <Box typography='body2' color='text.secondary'>註:支援文字檔: csv,json,md,txt; 圖檔: .png, jpeg, .jpg, webp; 文件檔案: pdf。若檔案過大可能會無效。</Box>
        </Box>

        {/* 待上傳檔案列表 */}
        <List dense>
          {files.map((file, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <IconButton edge="end" onClick={() => removeFile(index)}>
                  <DeleteIcon />
                </IconButton>
              }
            >
              <Typography variant="body2" noWrap sx={{ maxWidth: '80%' }}>
                {file.name} ({(file.size / 1024).toFixed(1)} KB)
              </Typography>
            </ListItem>
          ))}
        </List>

        {/* 送出按鈕 */}
        <Button type="submit" variant="contained" fullWidth
          endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
          disabled={loading}
        >
          {loading ? '上傳中...' : '送出對話'}
        </Button>
      </form>

      {loading && <LinearProgress sx={{ my: 2 }} />}

      <Paper variant="outlined" sx={{ p: 2, my: 2, borderLeft: 4, borderColor: 'primary.main' }}>
        <Markdown remarkPlugins={[remarkGfm]} >
          {responseText}
        </Markdown>
      </Paper>

      <Box component="div" sx={{ whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(responseRest, null, 2)}
      </Box>

    </Container>
  )
}
