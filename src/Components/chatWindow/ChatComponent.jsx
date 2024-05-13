import React, { useState } from "react";
import ChatList from "./ChatList/ChatList";
import Chat from "./Chat";
import { Box, Paper } from "@mui/material";

const ChatComponent = () => {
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
    <Box sx={{ display: "flex", justifyContent: "center", maxHeight: "968px" }}>
      <ChatList
        handleChatSelect={handleChatSelect}
        handleGroupSelect={handleGroupSelect}
      />

      <Paper sx={{ width: "968px", margin: "20px auto", position: "relative" }}>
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
