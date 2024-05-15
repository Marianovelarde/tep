import React from "react";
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
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";


const PageChat = () => {
  const [message, setMessage] = React.useState("");
  const [messages, setMessages] = React.useState([
    { id: 1, user: "Estudiante 1", text: "Hola, ¿cómo estás?" },
    { id: 2, user: "Yo", text: "Hola, ¡estoy bien! ¿Y tú?" },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { id: messages.length + 1, user: "Yo", text: message }]);
      setMessage("");
    }
  };

  return (
    <Grid container sx={{ height: "100vh" }}>
      <Grid item xs={12} md={3} sx={{ borderRight: "1px solid #e0e0e0", padding: "20px" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
          Estudiantes
        </Typography>
        <List>
          <ListItem button>
            <ListItemAvatar>
              <Avatar alt="Estudiante 1" src="path_to_avatar_1" />
            </ListItemAvatar>
            <ListItemText primary="Estudiante 1" />
          </ListItem>
          <ListItem button>
            <ListItemAvatar>
              <Avatar alt="Estudiante 2" src="path_to_avatar_2" />
            </ListItemAvatar>
            <ListItemText primary="Estudiante 2" />
          </ListItem>
          {/* Agrega más estudiantes aquí */}
        </List>
      </Grid>
      <Grid item xs={12} md={9} sx={{ display: "flex", flexDirection: "column" }}>
        <Box sx={{ flex: 1, overflowY: "auto", padding: "20px", backgroundColor: "#f9f9f9" }}>
          <List>
            {messages.map((msg) => (
              <ListItem key={msg.id}>
                <ListItemAvatar>
                  <Avatar>{msg.user[0]}</Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Typography
                      sx={{ fontWeight: msg.user === "Yo" ? "bold" : "regular" }}
                    >
                      {msg.user}
                    </Typography>
                  }
                  secondary={msg.text}
                />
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
            placeholder="Escribe tu mensaje..."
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
                  <IconButton onClick={handleSendMessage}>
                    <SendIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Grid>
    </Grid>
  );
};

export default PageChat;
