import React, { useState } from "react";
import ChatList from "../ChatList/ChatList";
import Chat from "./Chat";
import { Box, Paper, Slide, useMediaQuery, useTheme } from "@mui/material";
import { useSwipeable } from 'react-swipeable';

const ChatComponent = () => {
  const theme = useTheme();
<<<<<<< HEAD
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.down('md'))
=======
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
>>>>>>> origin/development-guido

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
    trackMouse: true,
  });

  return (
<<<<<<< HEAD
    <Box
      sx={{
        display: 'flex',
        height:  '100vh' ,
        marginTop: md ? '70px' : '200px',
        marginLeft: md ? '0' : '3%',
        width: '100%',
        overflowX: 'hidden',
        overflowY:'hidden',
       maxHeight: md ? '100vh' :'1000px'
      
      
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", md: "507px" }, 
          border: md ? 'none' : '1px solid #cccccc',
          
        
=======
    <Box 
      sx={{ 
        display: 'flex',
        maxHeight: '933px',
        marginTop: isXs ? '70px' : '200px',
        marginLeft: isXs ? '0' : '150px',
        maxWidth: '100%',
        overflowX: 'hidden',
      }}
    >
      <Box 
        sx={{ 
          width: { xs: "100%", md: "507px" },
          border: isXs ? 'none' : '1px solid #cccccc',
>>>>>>> origin/development-guido
        }}
      >
        <ChatList
          handleChatSelect={handleChatSelect}
          handleGroupSelect={handleGroupSelect}
          sx={{ width: "100%",alignItems:'center' }} 
        />
      </Box>
<<<<<<< HEAD
      {md && (
=======
      {isXs && (
>>>>>>> origin/development-guido
        <Slide direction="left" in={!!currentChat} mountOnEnter unmountOnExit>
          <Paper
            sx={{
              width: "100%",
              position: "fixed",
              top: 0,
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
              />
            )}
          </Paper>
        </Slide>
      )}
<<<<<<< HEAD
      {!md && currentChat && (
        <Paper
          sx={{
            width: xs ? '100%': '60%', 
=======
      {!isXs && currentChat && (
        <Paper
          sx={{
            width: { xs: "400px", md: "932px" },
>>>>>>> origin/development-guido
            position: "relative",
            border: "1px solid #cccccc",
<<<<<<< HEAD
          
=======
>>>>>>> origin/development-guido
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
