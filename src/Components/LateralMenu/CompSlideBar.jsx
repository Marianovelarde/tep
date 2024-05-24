// src/components/Sidebar.js
import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import BarChartIcon from '@mui/icons-material/BarChart';
import ChatIcon from '@mui/icons-material/Chat';
import SettingsIcon from '@mui/icons-material/Settings';

const CompSlideBar = () => {
  const menuItems = [
    { text: 'Material de estudio', icon: <MenuBookIcon />, path: '/material' },
    { text: 'Estadísticas', icon: <BarChartIcon />, path: '/estadisticas' },
    { text: 'Chat', icon: <ChatIcon />, path: '/chat' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
  ];

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{ width: 240, flexShrink: 0, [`& .MuiDrawer-paper`]: { width: 240, boxSizing: 'border-box' } }}
    >
      <div>
        <Typography variant="h6" align="center" gutterBottom>
          Total Education Program
        </Typography>
        <Typography variant="subtitle2" align="center" gutterBottom>
          Tu objetivo, es nuestra responsabilidad.
        </Typography>
      </div>
      <List>
        {menuItems.map((item) => (
          <ListItem button key={item.text}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default CompSlideBar;
