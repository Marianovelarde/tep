import { useState } from 'react';
import { Stack, Typography } from "@mui/material";
import logo from "../../assets/imgLogin/LogoColor.png";
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import DescriptionIcon from '@mui/icons-material/Description';
import BarChartIcon from '@mui/icons-material/BarChart';
import ChatIcon from '@mui/icons-material/Chat';
import TuneIcon from '@mui/icons-material/Tune';


const CompLateralMenu = () => {
  const menuItems = [
    { id: 1, icon: <DescriptionIcon sx={{fontSize:"20px"}} />, text: "Material de estudio" },
    { id: 2, icon: <BarChartIcon sx={{fontSize:"20px"}} />, text: "Estadisticas" },
    { id: 3, icon: <ChatIcon sx={{fontSize:"20px"}} />, text: "Chat" },
    { id: 4, icon: <TuneIcon sx={{fontSize:"20px"}} />, text: "Ajustes" }
  ];

  const [activeItemId, setActiveItemId] = useState(1);

  const handleItemClick = (itemId) => {
    setActiveItemId(itemId);
  };

  return (
    <Stack width="300px" position="fixed" height="100vh" boxShadow="0px 0px 5px 0px rgba(0,0,0,0.5)" zIndex={5}>
      <Stack sx={{display: "flex", justifyContent: "center", alignItems: "center", width: "100%", marginTop:"30px", borderBottom: "1px solid lightgray"}}>
        <img src={logo} alt="Logo" width="200px"/>
        <Stack sx={{display: "flex", flexDirection: "row",justifyContent: "center", alignItems: "center", width: "100%", gap:"10px", marginTop:"15px"}}>
          <Typography variant="h6" color="primary" textAlign="center">Nombre del curso</Typography>
          <MenuOpenIcon sx={{color:"lightgray", fontSize:"23px"}}/>
        </Stack>
      </Stack>
      <Stack sx={{paddingLeft:"40px", marginTop:"50px"}}>
        {menuItems.map((item) => (
          <Stack
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            color={activeItemId === item.id ? "#164773" : "#8988AA"}
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "end",
              gap:"15px",
              marginTop: "20px",
              cursor: "pointer"
            }}
          >
            {item.icon}
            <Typography variant="p">{item.text}</Typography>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
};

export default CompLateralMenu;
