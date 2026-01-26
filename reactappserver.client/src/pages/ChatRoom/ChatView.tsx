import { useMemo, useActionState, Fragment } from 'react'
import { Box, Typography, Button, TextField, Stack, Paper, Toolbar } from '@mui/material'
import { useAtomValue } from 'jotai'
import { chatRoomAtom } from './atom'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import useFormHand from './useFormHand'

export default function ChatView() {
  const { selectedChat } = useAtomValue(chatRoomAtom)
  const conversationNo = useMemo(() => selectedChat?.conversation_no ?? -1, [selectedChat])
  const chatHistory = useMemo(() => selectedChat?.chatHistory ?? [], [selectedChat])

  const handler = useFormHand()
  const [state, formAction, isPending] = useActionState(handler.chatSubmitAction, null)

  return (
    <Box>
      <Typography variant='h5' gutterBottom>{selectedChat?.conversation_no}. {selectedChat?.subject}</Typography>

      <Stack spacing={1} sx={{ mb: 2 }}>
        {chatHistory.map((c, index) => (
          <Fragment key={index}>
            <Paper variant='outlined' sx={{ alignSelf: 'end', maxWidth: '70%', p: 1 }}>
              {c.query.user_input}
            </Paper>
            <Box sx={{ p: 1 }}>
              <Markdown remarkPlugins={[remarkGfm]}>{c.reply.responseText}</Markdown>
            </Box>
          </Fragment>
        ))}
      </Stack>

      <Paper sx={{ p: 2 }} component="form" action={formAction}>
        <TextField label='user_input' name='user_input' defaultValue=''
          required fullWidth multiline />

        <input type="hidden" name="conversation_no" value={conversationNo} />
        <Toolbar>
          <Box flexGrow={1} />
          <Button type="submit" variant="contained" loading={isPending}>
            Send
          </Button>
        </Toolbar>
      </Paper>

      <Box component="div" sx={{ whiteSpace: 'pre-wrap', py: 1, px: 2 }}>
        <span>累計消耗 {state ? state.running_total_tokens : selectedChat?.running_total_tokens} tokens</span> | <span>預估費用 {selectedChat?.running_total_cost_usd} 美元</span>
      </Box>
    </Box>
  )
}
