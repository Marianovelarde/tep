import React, { useState } from "react";
import {
  Box,
  Paper,
  List,
  Typography,
  Stack,
  ListItem,
  Divider,
  ListItemText,
  useMediaQuery,
  useTheme,
  IconButton
} from "@mui/material";
import Groups from "./Groups";
import ImgAvatar from "../Chat/Avatar";
import SearchBar from "../ChatList/Search";

export default function ChatList({ handleChatSelect, handleGroupSelect }) {
  const [chats, setChats] = useState([
    { id: 1, name: "jose", img: "imagen_url_1" },
    { id: 2, name: "juan", img: "imagen_url_2" },
    { id: 3, name: "pedro", img: "imagen_url_3" },
    { id: 4, name: "andres", img: "imagen_url_4" },
    { id: 5, name: "victor", img: "imagen_url_2" },
    { id: 6, name: 'carlos', img: "imagen_url_3" },
    { id: 7, name: "andres", img: "imagen_url_4" },
  ]);

  const lastMessage = new Date().toLocaleTimeString();

  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));
  const md = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <Box sx={{ alignItems: "center", borderLeft: "none",maxWidth:md ?'507px' : '100%',padding:'10px' }}>
      <Paper
        sx={{     
          overflowY: "auto",
          scrollbarWidth: "none",       
           border: "none",
          flex:'wrap',       
          width:'100%',
          boxShadow:'none',
          heigth:'100%'
         
        
        
        }}
      >
        <Stack
          sx={{
            position:  "sticky",
            top: "0px",
            backgroundColor: "white",
            zIndex: 1,
            
          }}
        >
          <Typography
           
            sx={{
              margin: "10px",
              width: "125px",
              fontSize: "24px",
              fontFamily: "poppins",
              marginTop: "40px",
              marginLeft: xs ? "25px" : "45px",
            }}
          >
            Mensajes
          </Typography>

          <Stack
            sx={{
              alignItems: "center",
              padding: "15px",
              marginBottom: "30px",
            }}
          >
            <SearchBar />
          </Stack>
        </Stack>
        <List sx={{padding:'5px' }} >
          <Groups handleGroupSelect={handleGroupSelect}  />
          {chats.length > 0 && (
            <>
              <Typography
                variant="subtitle1"
                sx={{
              //    margin: "15px 10px 10px 10px",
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
                  width: "100%" ,
                  height: xs ? "auto" : "278px",
                  alignItems:{xs:'center'}
                  
                }}
              >
                {chats.map((chat) => (
                  <ListItem button
                    sx={{
                      borderBottom: "2px solid #C1BBEB",
                      borderColor: "#C1BBEB",
                      width: xs ? '100%': '90%',
                      height: "80px",
                      marginLeft: xs ? '5px': "35px",
                      display: "flex",
                     
                    }}
                    key={chat.id}
                    onClick={() => handleChatSelect(chat)}
                  >
                    <ImgAvatar src={chat.img} sx={{ marginLeft: "40px" }} />

                    <ListItemText
                      sx={{
                        width: "100%",
                        marginLeft: "20px",
                        marginTop: "20px",
                      }}
                    >
                      <Stack direction="column">
                        <Typography  sx={{ marginLeft: "10px" }}>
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
                    <Stack>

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
                    <Box
              sx={{
                backgroundColor: "#2196F3",
                color: "#fff",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                ml: 1,
                mb:-2
              }}
            >
              2
            </Box>
                        </Stack>
                  </ListItem>
                ))}
              </Box>
            </>
          )}
        </List>
      </Paper>
      
      <Stack 
        sx={{
          backgroundColor: "white",
          alignItems: "center",
          height: "70px",
          position: "sticky",
          top: "0",
          zIndex: 1,
          marginBottom: "0px",
          padding: "0px 15px 0px 15px",
        }}
      >
      
<IconButton>

        <Typography component="p" sx={{ color: "#2EA4FE", fontSize: "18px", marginTop: "15px" }}>
          Ver Mas
        </Typography>
</IconButton>
      
      </Stack>
    </Box>
  );
}
