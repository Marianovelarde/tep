import React from "react";
import { useState, useEffect, useRef } from "react";
import { ListItem, ListItemText, Typography, Stack, Box, useMediaQuery, Divider } from "@mui/material";
import {useTheme} from "@mui/material";
import ImgAvatar from "./Avatar";
import VideoChat from "./VideoChat";
import MenuIcon from "./MenuIcon";
import InputMessage from "./inputMessage";
import CircleIcon from '@mui/icons-material/Circle';

export default function Chat({ chatMessages, currentChat, setChatMessages }) {

  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));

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
      sx={{ heigth: "100%", maxHeight:  "850px", overflowY: 'auto',maxWidth:'100%', scrollbarWidth:'none',justifyContent:'center',overflowX:'hidden' , overflowx:'none',  }}
    >
      {currentChat ? (
        <>
          <Stack
            sx={{
              position: "sticky",
              top: "0px",
              backgroundColor: "white",
              zIndex:1 , 
            }}
          >
            <ListItem
              sx={{
                
                borderColor: "#C1BBEB",
                width:"100%",
                height: "120px",
                marginLeft:xs ? '20px': "35px",
                display: "flex",
                marginTop: "0px",
              }}
            >
              <ImgAvatar
                src={currentChat.img}
                sx={{
                  marginLeft:  "40px",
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
                    <Stack sx={{display:'flex',flexDirection:'row',mb:-1,ml:'10px'}}>
                  <CircleIcon sx={{ fontSize: 15, color: 'lightgreen' }} />
                  <Typography
                    component="p"
                    sx={{
                      fontSize: "14px",
                      color: "#777777",
                      marginLeft: "10px",
                    }}
                  >
                    Online
                  </Typography>
                      </Stack>
                </Stack>
              </ListItemText>
              <Stack>
                <VideoChat sx={{ marginRigth: "35px" }} />
              </Stack>
              <Stack>
                <MenuIcon sx={{ marginRigth: "40px" }} />
              </Stack>
            </ListItem>
          <Stack sx={{alignItems:'center',marginTop:0}} >

          <Divider sx={{width:{xs:'370px',md:'100%'}}} />
          </Stack>
          </Stack>
          <Box
            sx={{
              flexGrow: 1,
              marginBottom: "5px",
              
              
            }}
          >
            <Stack sx={{ margin: '30px' }}>
              {(chatMessages[currentChat.id] || []).map((msg, index) => (
                <Stack
                  key={index}
                  sx={{
                    
                    display:'flex',
                    padding: "20px",
                   margin:'25px 5px 20px 20px' ,
                    borderRadius: "20px 20px 0px 20px",
                    alignSelf: msg.sender === "Me" ? "flex-end" : "flex-start",
                    backgroundColor:
                      msg.sender === "Me" ? "#2196F3" : "#f5f5f5",
                     
                   
                    position: "relative",
                    
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: xs ?'12px': "18px",
                      fontFamily: "poppins",
                      fontWeight: "400px",
                      lineHeightL: "27px",
                      padding:'4px',     
                    color:
                    msg.sender === 'Me'? "white": 'black',
                    }}
                  >
                     {msg.content}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "#cccccc",
                      fontSize: "0.5rem",
                      position: "absolute",
                      bottom: "-25px",
                      alignSelf:'flexEnd'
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
              width: "100%",
              bottom: 7,
              left: 0,
              width: "93%",
              display: "flex",
              padding: "20px",
              borderTop: "1px solid #e0e0e0",
              backgroundColor: "white",
              zIndex: 2,
              height:{xs:'30px',md:'55px'},
        
             


             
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
