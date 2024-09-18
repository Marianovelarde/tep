import React from "react";
import { Box, Typography, ListItem, ListItemText, useMediaQuery,useTheme,Stack } from "@mui/material";
import ImgAvatar from "../Chat/Avatar";

function Groups({ handleGroupSelect }) {
  const lastMessage = new Date().toLocaleTimeString();
  const groups = [
    { id: 1, name: "Grupo 1", img: ImgAvatar },
    { id: 2, name: "Grupo 2", img: ImgAvatar },
    { id: 3, name: "Grupo 3", img: ImgAvatar },
    { id: 4, name: "Grupo 4", img: ImgAvatar },
  ];
  const theme =useTheme()
     const xs = useMediaQuery(theme.breakpoints.down('sm'))
  return (
    <Box>
      <Box>
        {groups.length > 0 && (
          <Typography
           
            sx={{
              margin: "10px",
              color: "grey",
             // margin: "10px",
              fontSize: "20px",
              fontFamily: "poppins",
              marginLeft: "38px",
            }}
          >
            Grupos
          </Typography>
        )}
      </Box>

      {groups.map((group) => (
        <ListItem  button
          sx={{
            borderBottom: "2px solid #C1BBEB",
            borderColor: "#C1BBEB",
            width: xs ? '100%': '90%',
            height: "80px",
            marginLeft: xs ? '5px': "35px",
            display: "flex",
          }}
          key={group.id}
          onClick={() => handleGroupSelect(group)}
        >
          <ImgAvatar src={group.img} sx={{ marginLeft: "40px" }} />

          <ListItemText
            sx={{ width: "16px", marginLeft: "20px", marginTop: "10px" }}
          >
           

            <Box direction="column">
              <Typography variant="subtitle1" sx={{ marginLeft: "10px" }}>
                {group.name}
              </Typography>
              <Typography
                component="p"
                sx={{ fontSize: "14px", color: "#777777", marginLeft: "10px" }}
              >
                Lorem ipsum...
              </Typography>
            
            </Box>
          </ListItemText>
          <Stack>
          
          <Typography
            sx={{ fontFamily: "poppins", fontSize: "14px", color: "#777777" }}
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
  );
}

export default Groups;
