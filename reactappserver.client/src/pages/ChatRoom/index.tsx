import { useState } from 'react'
import type { FormEvent } from 'react'
import { Box, Button, Container, OutlinedInput, Paper, Toolbar } from '@mui/material'

interface ChatRequest {
  message: string
}

interface ChatResponse {
  response: string
}

export default function ChatRoom() {
  const [inputText, setInputText] = useState<string>('')
  const [respText, setRespText] = useState<string>('無')
  const [loading, setLoading] = useState<boolean>(false)

  return (
    <Container>
      <Box whiteSpace='pre'>{respText}</Box>

      <Paper sx={{ p: 2, mx: 'auto', width: 600 }}
        component='form' onSubmit={handleSubmit}
      >
        <OutlinedInput value={inputText} onChange={e => setInputText(e.target.value)} fullWidth multiline  />
        <Toolbar>
          <Box flexGrow={1} />
          <Button type='submit' variant='contained' loading={loading}>Send</Button>
        </Toolbar>
      </Paper>
    </Container>
  )

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      setLoading(true)

      const request: ChatRequest = {
        message: inputText
      }

      const response = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      })

      setInputText('');

      if (!response.ok) throw new Error('Request failed');
      const data: ChatResponse = await response.json()

      setRespText(text => text + '\n' + data.response)
    }
    catch (err) {
      alert('出現例外,請查看 console。')
      console.error(err)
    }
    finally {
      setLoading(false)
    }
  }
}