import { Stack } from '@mui/material'
import React from 'react'
import ChatWindow from '../../Components/chatWindow/Chat/ChatComponent'

export default function PageChatWindow  ()  {
  return (
    <Stack sx={{ marginTop:'58px',alignItems:'center' , display:'flex'}} >
       <ChatWindow/>

    </Stack>
  )
}
