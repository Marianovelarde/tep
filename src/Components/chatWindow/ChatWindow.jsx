import React, { useState, useRef, useEffect } from "react";
import {
  Paper,
  List,
  ListItem,
  ListItemText,
  Typography,
  Divider,
  TextField,
  Button,
  InputAdornment,
  Stack,
  Box,
} from "@mui/material";
import Search from "./Search";
import SendIcon from "@mui/icons-material/Send";
import AttachmentOutlinedIcon from "@mui/icons-material/AttachmentOutlined";
import ImgAvatar from "./Avatar";
// import Groups from "./Groups";

const ChatWindow = () => {
  const [currentChat, setCurrentChat] = useState(null);
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState({});

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
  }, [chatMessages]);

  const chats = [
    { id: 1, name: "jose", img: { ImgAvatar } },
    { id: 2, name: "juan", img: { ImgAvatar } },
    { id: 3, name: "pedron", img: { ImgAvatar } },
    { id: 4, name: "andre", img: { ImgAvatar } },
  ];

  const groups = [
    { id: 1, name: "Grupo 1", img: { ImgAvatar } },
    { id: 2, name: "Grupo 2", img: { ImgAvatar } },
  ];

  const handleChatSelect = (chat) => {
    setCurrentChat(chat);
    if (!chatMessages[chat.id]) {
      setChatMessages({ ...chatMessages, [chat.id]: [] });
    }
  };

  const lastMessage = new Date().toLocaleTimeString();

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

  const handleGroupSelect = (group) => {
    setCurrentChat(group);
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", height: "800px" }}>
      <Paper sx={{ width: "507px", margin: "20px 0px" }}>
        <List>
          <Typography
            variant="h6"
            sx={{
              margin: "10px",
              width: "125px",
              fontSize: "24px",
              fontFamily: "poppins",
              marginTop: "28px ",
              marginLeft: "38px",
            }}
          >
            Mensajes
          </Typography>
          <Stack
            sx={{
              alignItems: "center",
            }}
          >
            <Search />
          </Stack>
          {/* <Groups/> */}
          {chats.length > 0 && (
            <>
              <Typography
                variant="subtitle1"
                sx={{
                  margin: "10px",
                  color: "grey",
                  margin: "10px",
                  fontSize: "20px",
                  fontFamily: "poppins",
                  marginLeft: "38px",
                }}
              >
                Chats
              </Typography>
              <Box
                sx={{
                  width: "443px",
                  height: "278px",
                }}
              >
                {chats.map((chat) => (
                  <ListItem
                    sx={{
                      borderBottom: "2px  solid",
                      borderColor: "#C1BBEB",
                      width: "443px",
                      height: "80px",
                      marginLeft: "35px",
                      display: "flex",
                    }}
                    key={chat.id}
                    onClick={() => handleChatSelect(chat)}
                  >
                    <ImgAvatar src={chats.img} sx={{ marginLeft: "40px" }} />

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
                          sx={{ marginLeft: "10px" }}
                        >
                          {chat.name}
                        </Typography>
                        <Typography
                          component="p"
                          sx={{
                            fontSize: "14px",
                            color: "#777777",
                            marginLeft: "10px",
                          }}
                        >
                          Lorem ipsum...
                        </Typography>
                      </Stack>
                    </ListItemText>
                    <Typography
                      sx={{
                        fontFamily: "poppins",
                        fontSize: "14px",
                        color: "#777777",
                        marginTop: "-20px",
                      }}
                    >
                      {lastMessage ? lastMessage : ""}
                    </Typography>
                    <Divider />
                  </ListItem>
                ))}
              </Box>
            </>
          )}
        </List>
      </Paper>

      <Paper sx={{ width: "968px", margin: "20px auto", position: "relative" }}>
        <Stack
          ref={messagesEndRef}
          sx={{ height: "600px", overflowY: "scroll" }}
        >
          {currentChat ? (
            <>
              <Stack
                sx={{
                  marginLeft: "20px",
                  justifyContent: "center",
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
                  }}
                >
                  <ImgAvatar
                    src={currentChat.img}
                    sx={{ marginLeft: "40px", width: "25px", height: "25px" }}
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
                        sx={{ marginLeft: "10px" }}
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
                        borderRadius: "20px",
                        alignSelf:
                          msg.sender === "Me" ? "flex-end" : "flex-start",
                        backgroundColor:
                          msg.sender === "Me" ? "#2ea4fe" : "#f5f5f5",
                        borderRadius: "10px",
                        color: "white",
                        position: "relative",
                      }}
                    >
                      <Typography variant="subtitle1">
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
            </>
          ) : (
            <Typography variant="h6">Selecciona un chat</Typography>
          )}
        </Stack>

        <Box
          sx={{
            position: "absolute",
            width: "95%",
            bottom: 0,
            left: 0,
            width: "90%",
            display: "flex",
            padding: "20px",
            borderTop: "1px solid #e0e0e0",
            backgroundColor: "white",
            zIndex: 2,
          }}
        >
          <TextField
            placeholder="Escribe tu mensaje"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            variant="outlined"
            fullWidth
            onKeyPress={handleKeyPress}
            sx={{
              borderRadius: "25px",
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment>
                  <AttachmentOutlinedIcon
                    sx={{ transform: "rotate(120deg)", margin: "0px 10px" }}
                  />
                  <Button
                    sx={{
                      padding: "10px",
                      borderRadius: "15px",
                      backgroundColor: "#2ea4fe",
                    }}
                    onClick={handleSendMessage}
                  >
                    Enviar
                    <SendIcon sx={{ marginLeft: "10px" }} />
                  </Button>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default ChatWindow;
