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
  
} from "@mui/material";
import Groups from "./Groups";
import ImgAvatar from "../Avatar";
import SearchBar from "./Search";

export default function ChatList({ handleChatSelect, handleGroupSelect }) {
  const [chats, setChats] = useState([
    { id: 1, name: "jose", img: "imagen_url_1" },
    { id: 2, name: "juan", img: "imagen_url_2" },
    { id: 3, name: "pedron", img: "imagen_url_3" },
    { id: 4, name: "andre", img: "imagen_url_4" },
  ]);

  const lastMessage = new Date().toLocaleTimeString();

  return (
    <Box>
      <Paper
        sx={{
          width: "507px",
          maxHeight: "968px",
          overflowY: "auto",
          margin: "20px 0px",
          scrollbarWidth: "none",
        }}
      >
        <Stack
          sx={{
            position: "sticky",
            top: "0px",
            backgroundColor: "white",
            zIndex: 1,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              margin: "10px",
              width: "125px",
              fontSize: "24px",
              fontFamily: "poppins",
              marginTop: "40px ",
              marginLeft: "45px",
            }}
          >
            Mensajes
          </Typography>

          <Stack
            sx={{
              alignItems: "center",
              padding:'15px'
            }}
          >
            <SearchBar />
          </Stack>
        </Stack>
        <List>
          <Groups handleGroupSelect={handleGroupSelect} />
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
                  top:'15px'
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
                      borderBottom: "2px solid",
                      borderColor: "#C1BBEB",
                      width: "443px",
                      height: "80px",
                      marginLeft: "35px",
                      display: "flex",
                    }}
                    key={chat.id}
                    onClick={() => handleChatSelect(chat)}
                  >
                    <ImgAvatar src={chat.img} sx={{ marginLeft: "40px" }} />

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
    </Box>
  );
}
