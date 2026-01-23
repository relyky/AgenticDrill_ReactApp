import { useEffect } from 'react'
import { Box, Button, List, ListItem, ListItemButton, ListItemText } from '@mui/material'
import { useAtomValue } from 'jotai'
import { chatRoomAtom } from './atom'
import useFormHand from './useFormHand'

export default function Sidebar() {
  // const [loading, setLoading] = useState<boolean>(false)
  const { chatList, selectedChat } = useAtomValue(chatRoomAtom)
  const handler = useFormHand()

  useEffect(() => {
    handler.handleQuery()
  }, [])

  return (
    <Box>
      <Button fullWidth onClick={() => handler.setCreateMode()} >新的對話</Button>

      <List>
        {Array.isArray(chatList) && chatList.map((c) => (
          <ListItem key={c.conversation_no} disablePadding>
            <ListItemButton
              selected={selectedChat?.conversation_no === c.conversation_no}
              onClick={() => handler.handlePickChat(c)}>
              <ListItemText primary={`${c.conversation_no}. ${c.subject}`} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
