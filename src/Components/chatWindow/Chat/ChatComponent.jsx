import React, { useState } from "react";
import {
  Avatar,
  Box,
  Grid,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  TextField,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SendIcon from "@mui/icons-material/Send";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VideocamIcon from "@mui/icons-material/Videocam";

const ChatComponent = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, user: "Profesor", text: "Hola Nabila!", avatar: "path_to_profesor_avatar", sentAt: "12:45 PM", align: "left" },
    { id: 2, user: "Nabila", text: "Hola teacher", avatar: "path_to_student_avatar", sentAt: "12:45 PM", align: "right" },
    { id: 3, user: "Nabila", text: "Sí, no entiendo cómo realizar esa actividad y quería más información.", avatar: "path_to_student_avatar", sentAt: "12:45 PM", align: "right" },
  ]);

  const [isOnline, setIsOnline] = useState(true);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        { id: messages.length + 1, user: "Yo", text: message, avatar: "path_to_my_avatar", sentAt: "12:45 PM", align: "right" },
      ]);
      setMessage("");
    }
  };

  return (
    <Grid container sx={{ height: "100vh", flexDirection: { xs: "column", md: "row" } }}>
      {/* Lista de chats */}
      <Grid
        item
        xs={12}
        md={5} 
        sx={{
          borderRight: { md: "1px solid #e0e0e0" },
          padding: "20px",
          display: { xs: "none", md: "block" },
        }}
      >
        <Typography 
          variant="h6" 
          sx={{ 
            fontFamily: "Poppins", 
            fontSize: "24px", 
            fontWeight: 700, 
            lineHeight: "36px", 
            textAlign: "left", 
            color: "#303972", 
            mb: 2 
          }}
        >
          Mensajes
        </Typography>

        <TextField
          fullWidth
          placeholder="Busca aquí"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{
            mb: 2,
            borderRadius: '20px 20px 20px 20px',
            '& .MuiOutlinedInput-root': {
              borderRadius: '20px 20px 20px 20px',
            },
          }}
        />
      <Typography variant="subtitle1" sx={{ mb: 1, color: "#A098AE" }}>
        Grupos
      </Typography>

        <List>
          <ListItem button sx={{ paddingRight: '16px' }}>
            <ListItemAvatar>
              <Avatar />
            </ListItemAvatar>
            <ListItemText 
              primary="Nombre del grupo" 
              secondary="Lorem ipsum dolor sit amet..." 
              primaryTypographyProps={{ 
                noWrap: true, 
                style: { 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap' 
                } 
              }}
            />
            <Typography variant="caption">12:45 PM</Typography>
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
              }}
            >
              2
            </Box>
          </ListItem>
          {/* Agrega más grupos aquí */}
        </List>
        <Typography variant="subtitle1" sx={{ mb: 1 , color: "#A098AE" }}>
          Chats
        </Typography>
        <List>
          <ListItem button sx={{ paddingRight: '16px' }}>
            <ListItemAvatar>
              <Avatar src="path_to_avatar_samantha" />
            </ListItemAvatar>
            <ListItemText 
              primary="Samantha William" 
              secondary="Lorem ipsum dolor sit amet..." 
              primaryTypographyProps={{ 
                noWrap: true, 
                style: { 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap' 
                } 
              }}
            />
            <Typography variant="caption">12:45 PM</Typography>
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
              }}
            >
              2
            </Box>
          </ListItem>
          <ListItem button sx={{ paddingRight: '16px' }}>
            <ListItemAvatar>
              <Avatar src="path_to_avatar_tony" />
            </ListItemAvatar>
            <ListItemText 
              primary="Tony Soap" 
              secondary="Lorem ipsum dolor sit amet..." 
              primaryTypographyProps={{ 
                noWrap: true, 
                style: { 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap' 
                } 
              }}
            />
            <Typography variant="caption">12:45 PM</Typography>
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
              }}
            >
              2
            </Box>
          </ListItem>
          <ListItem button sx={{ paddingRight: '16px' }}>
            <ListItemAvatar>
              <Avatar src="path_to_avatar_karen" />
            </ListItemAvatar>
            <ListItemText 
              primary="Karen Hope" 
              secondary="Lorem ipsum dolor sit amet..." 
              primaryTypographyProps={{ 
                noWrap: true, 
                style: { 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap' 
                } 
              }}
            />
            <Typography variant="caption">12:45 PM</Typography>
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
              }}
            >
              2
            </Box>
          </ListItem>
          {/* Agrega más chats aquí */}
        </List>
        <Typography variant="body2" sx={{ mt: 2, textAlign: "center", color: "#2196F3", cursor: "pointer" }}>
          Ver más
        </Typography>
      </Grid>
      {/* Vista de mensajes */}
      <Grid item xs={12} md={7} sx={{ display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            padding: "20px",
            borderBottom: "1px solid #e0e0e0",
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "space-between", md: "flex-start" },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Avatar src="path_to_profesor_avatar" />
            <Box sx={{ ml: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                Profesor
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Box
                  sx={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: isOnline ? "#4CBC9A" : "grey",
                    mr: 1,
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    color: "#A098AE",
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    fontWeight: 400,
                    lineHeight: "27px",
                    textAlign: "left",
                  }}
                >
                  {isOnline ? "Online" : "Offline"}
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box sx={{ ml: "auto", display: "flex", alignItems: "center" }}>
            <IconButton>
              <VideocamIcon />
            </IconButton>
            <IconButton>
              <MoreVertIcon />
            </IconButton>
          </Box>
        </Box>
        <Box sx={{ flex: 1, overflowY: "auto", padding: "20px", backgroundColor: "#f9f9f9" }}>
          <List>
            {messages.map((msg) => (
              <ListItem key={msg.id} sx={{ justifyContent: msg.align === "right" ? "flex-end" : "flex-start" }}>
                <Box
                  sx={{
                    backgroundColor: msg.align === "right" ? "#2ea4fe" : "#E8E8E8",
                    color: msg.align === "right" ? "#fff" : "#303972",
                    borderRadius: "10px",
                    padding: "10px 15px",
                    maxWidth: "60%",
                    textAlign: msg.align === "right" ? "right" : "left",
                  }}
                >
                  <Typography variant="body2">{msg.text}</Typography>
                  <Typography variant="caption" sx={{ display: "block", mt: 1 }}>
                    {msg.sentAt}
                  </Typography>
                </Box>
              </ListItem>
            ))}
          </List>
        </Box>
        <Box
          sx={{
            borderTop: "1px solid #e0e0e0",
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <TextField
            fullWidth
            placeholder="Escribe tu mensaje"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                handleSendMessage();
              }
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Button onClick={handleSendMessage} sx={{ backgroundColor: "#2196F3", color: "#fff" }}>
                    Enviar
                    <SendIcon sx={{ ml: 1 }} />
                  </Button>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Grid>
    </Grid>
  );
};

export default ChatComponent;
