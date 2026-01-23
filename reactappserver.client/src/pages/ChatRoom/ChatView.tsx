import { useMemo, useActionState } from 'react'
import { Box, Typography, Button, TextField, Paper, Toolbar } from '@mui/material'
import { useAtomValue } from 'jotai'
import { chatRoomAtom, chatRoomSettingsAtom } from './atom'
import useFormHand from './useFormHand'

export default function ChatView() {
  const { selectedChat } = useAtomValue(chatRoomAtom)
  const conversationNo = useMemo(() => selectedChat?.conversation_no ?? -1, [selectedChat])

  const handler = useFormHand()
  const [state, formAction, isPending] = useActionState(handler.chatSubmitAction, null)

  return (
    <Box>
      <Typography variant='h5' gutterBottom>{selectedChat?.conversation_no}. {selectedChat?.subject}</Typography>

      <Paper sx={{ p: 2 }} component="form" action={formAction}>
        <TextField label='user_input' name='user_input' defaultValue='我是誰?'
          required fullWidth multiline />

        <input type="hidden" name="conversation_no" value={conversationNo} />
        <Toolbar>
          <Box flexGrow={1} />
          <Button type="submit" variant="contained" loading={isPending}>
            Send
          </Button>
        </Toolbar>
      </Paper>

      <Box component="div" sx={{ whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(state, null, 2)}
      </Box>
    </Box>
  )
}
