import React, { useState } from "react";
import ChatList from "./ChatList";
import Chat from "./ChatWindow";
import { Box, Paper, Slide, useMediaQuery, useTheme,Stack } from "@mui/material";
import {useSwipeable} from 'react-swipeable'
import CompCardGray from '../../Cards/CompCardGray'

const ChatComponent = () => {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.down('md'))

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
    <Stack sx={{width:'90%',margin:'0px auto',mt:'5%'}}>
      <Stack>
        <CompCardGray sx={{
      marginBottom:'120px'
    
    }}/>
      </Stack>

    <Box
      sx={{
        display: 'flex',
        height:  '100vh' ,
        marginTop: md ? '50px' : '50px',
        marginLeft: md ? '0' : '2%',
        width: '100%',
        overflowX: 'hidden',
        overflowY:'hidden',
       maxHeight: md ? '100vh' :'1000px',
       
      
      }}
    >
      
      <Box
        sx={{
          width: { xs: "100%", md: "507px" }, 
          border: md ? 'none' : '1px solid #cccccc',
          
          
        
        }}
      >
        <ChatList
          handleChatSelect={handleChatSelect}
          handleGroupSelect={handleGroupSelect}
          sx={{ width: "100%",alignItems:'center' }} 
        />
      </Box>
      {md && (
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
      {!md && currentChat && (
        <Paper
          sx={{
            width: { xs: "100%", md: "60%" }, 
            position: "relative",
            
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
      </Stack>
  );
};

export default ChatComponent;
