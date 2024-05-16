import React, { useState } from "react";
import ChatList from "../ChatList/ChatList";
import Chat from "./Chat";
import { Box, Paper } from "@mui/material";
import{ useMediaQuery,useTheme} from "@mui/material";

const ChatComponent = () => {

  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.down("md"));

  const [currentChat, setCurrentChat] = useState(null);
  const [chatMessages, setChatMessages] = useState({});

  const handleChatSelect = (chat) => {
    setCurrentChat(chat);
    if (!chatMessages[chat.id]) {
      setChatMessages({ ...chatMessages, [chat.id]: [] });
    }
  };
  const handleGroupSelect = (group) => {
    setCurrentChat(group);
  };

  return (
    

    <Box sx={{ display:'flex', justifyContent: "center", maxHeight: "968px" ,border:'1px solid  #cccccc',borderRadius:'8px',marginBottom:'35px'}}>
      
      <ChatList
        handleChatSelect={handleChatSelect}
        handleGroupSelect={handleGroupSelect}
        
        />

      <Paper sx={{ width: "932px", position: "relative" }}>
        <Chat
          currentChat={currentChat}
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        />
      </Paper>
    </Box>
    
  );
};

export default ChatComponent;
