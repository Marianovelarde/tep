import React, { useState } from "react";
import ChatList from "./ChatList";
import Chat from "./ChatWindow";
import { Box, Paper, Slide, useMediaQuery, useTheme } from "@mui/material";
import {useSwipeable} from 'react-swipeable'

const ChatComponent = () => {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));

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

  const handleCloseChat = () => {
    setCurrentChat(null);
  };

  const handlers = useSwipeable({
    onSwipedRight: () => handleCloseChat(),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true
  });

  return (
    <Box sx={{ display: 'flex',maxHeigth:'933px',marginTop:xs ?'70px': '200px', marginLeft: xs ? '' : '150px',  maxWidth: '100%'}}>
      <Box sx={{ width: { xs: "100%", md: "507px" },border: xs ? 'none' : '1px solid #cccccc '}}>
        <ChatList
          handleChatSelect={handleChatSelect}
          handleGroupSelect={handleGroupSelect}
          sx={{ width: { xs: "100%", md: "507px" } }}
        />
      </Box>
      {xs && (
        <Slide direction={currentChat ? "left" : "left"} in={!!currentChat} mountOnEnter unmountOnExit>
          <Paper
            sx={{
              width: "100%",
              position: "fixed",
              top: 0,
               overflowX:'none',
              left: 0,
              bottom: 0,
              zIndex: 9999,
            }}
            {...handlers}
          >
            {currentChat && ( 

              <Chat
              currentChat={currentChat}
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
              sx={{width:'100%'

              }}
              />
            )}
          </Paper>
        </Slide>
      )}
      {!xs && currentChat && (
        <Paper
          sx={{
             width: { xs: "100%", md: "932px" },
            position: "relative",
            maxHeight: "100%",
            border: "1px solid #cccccc",
            borderRadius: "8px",
            
           
          
          }}
        >
          <Chat
            currentChat={currentChat}
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
            
          />
        </Paper>
      )}
    </Box>
  );
};

export default ChatComponent;
