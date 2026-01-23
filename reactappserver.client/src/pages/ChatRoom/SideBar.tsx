import { useEffect, useEffectEvent, useState } from 'react'
import { Box } from '@mui/material'
import { useAtomValue } from 'jotai'
import { chatRoomAtom } from './atom'
import useFormHand from './useFormHand'

export default function Sidebar() {
  // const [loading, setLoading] = useState<boolean>(false)
  const { chatList } = useAtomValue(chatRoomAtom)
  const handler = useFormHand()

  useEffect(() => {
    handler.handleQuery()
  },[])

  return (
    <Box>
      <p>線上會話清單</p>
      {/* loading && <p>loading</p>  */}

      {Array.isArray(chatList) && chatList.map((c) => {
        return (
          <p key={c.conversation_no}>{c.conversation_no}. {c.subject}</p>
        )
      })}
    </Box>
  );
}
