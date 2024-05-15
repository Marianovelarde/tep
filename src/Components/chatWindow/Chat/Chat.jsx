import React from "react";
import { useState, useEffect, useRef } from "react";
import { ListItem, ListItemText, Typography, Stack, Box } from "@mui/material";

import ImgAvatar from "./Avatar";
import VideoChat from "./VideoChat";
import MenuIcon from "./MenuIcon";
import InputMessage from "./inputMessage";

export default function Chat({ chatMessages, currentChat, setChatMessages }) {
  const [message, setMessage] = useState("");

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (message.trim() !== "" && currentChat) {
      const currentTime = new Date().toLocaleTimeString();
      const currentDate = new Date().toLocaleDateString();
      const newMessage = {
        sender: "Me",
        content: message,
        time: currentTime,
        date: currentDate,
      };
      const updatedChatMessages = {
        ...chatMessages,
        [currentChat.id]: [...(chatMessages[currentChat.id] || []), newMessage],
      };
      setChatMessages(updatedChatMessages);
      setMessage("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <Stack
      ref={messagesEndRef}
      sx={{ height: "100%", maxHeight: "860px", overflowY: "scroll" }}
    >
      {currentChat ? (
        <>
          <Stack
            sx={{
              position: "sticky",
              top: "0px",
              backgroundColor: "white",
              zIndex: 1,
            }}
          >
            <ListItem
              sx={{
                borderBottom: "2px  solid",
                borderColor: "#C1BBEB",
                width: "95%",
                height: "120px",
                marginLeft: "35px",
                display: "flex",
                marginTop: "0px",
              }}
            >
              <ImgAvatar
                src={currentChat.img}
                sx={{
                  marginLeft: "40px",
                  marginRigth: "20px",
                  width: "35px",
                  height: "35px",
                }}
              />

              <ListItemText
                sx={{
                  width: "16px",
                  marginLeft: "20px",
                  marginTop: "10px",
                }}
              >
                <Stack direction="column">
                  <Typography
                    variant="subtitle1"
                    sx={{
                      marginLeft: "10px",
                      width: "103px",
                      fontSize: "22px",
                      fontFamily: "poppins",
                      fontWeight: "700",
                    }}
                  >
                    {currentChat.name}
                  </Typography>
                  <Typography
                    component="p"
                    sx={{
                      fontSize: "14px",
                      color: "#777777",
                      marginLeft: "10px",
                    }}
                  >
                    online
                  </Typography>
                </Stack>
              </ListItemText>
              <Stack>
                <VideoChat sx={{ marginRigth: "25px" }} />
              </Stack>
              <Stack>
                <MenuIcon sx={{ marginRigth: "25px" }} />
              </Stack>
            </ListItem>
          </Stack>
          <Box
            sx={{
              flexGrow: 1,
              marginBottom: "5px",
            }}
          >
            <Stack sx={{ margin: "35px" }}>
              {(chatMessages[currentChat.id] || []).map((msg, index) => (
                <Stack
                  key={index}
                  sx={{
                    padding: "10px",
                    marginBottom: "10px",
                    marginTop: "10px",
                    borderRadius: "20px 20px 0px 20px",
                    alignSelf: msg.sender === "Me" ? "flex-end" : "flex-start",
                    backgroundColor:
                      msg.sender === "Me" ? "#2ea4fe" : "#f5f5f5",
                    borderRadius: "10px",
                    color: "white",
                    position: "relative",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: "18px",
                      fontFamily: "poppins",
                      fontWeight: "400px",
                      lineHeightL: "27px",
                    }}
                  >
                    {msg.sender}: {msg.content}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "gray",
                      fontSize: "0.8rem",
                      position: "absolute",
                      bottom: "-25px",
                    }}
                  >
                    {msg.time}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
          <Stack
            sx={{
              position: "absolute",
              width: "95%",
              bottom: 0,
              left: 0,
              width: "90%",
              display: "flex",
              padding: "25px",
              borderTop: "1px solid #e0e0e0",
              backgroundColor: "white",
              zIndex: 2,
            }}
          >
            <InputMessage
              setMessage={setMessage}
              message={message}
              handleKeyPress={handleKeyPress}
              handleSendMessage={handleSendMessage}
            />
          </Stack>
        </>
      ) : (
        <Typography variant="h6">Selecciona un chat</Typography>
      )}
    </Stack>
  );
}
