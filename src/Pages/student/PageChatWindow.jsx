import { Stack } from '@mui/material'
import React from 'react'
import ChatWindow from '../../Components/chatWindow/Chat/ChatComponent'

export default function PageChatWindow  ()  {
  return (
    <Stack sx={{ marginTop:'235px',alignItems:'center',maxHeight:'968px',display:'flex'}} >
       <ChatWindow/>

    </Stack>
  )
}
