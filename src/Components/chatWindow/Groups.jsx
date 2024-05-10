import React from 'react'
import { Box,Typography,ListItem,ListItemText,Divider } from '@mui/system'
import ImgAvatar from './Avatar'


function Groups() {
 
    const lastMessage = new Date().toLocaleTimeString();
    const groups = [
        { id: 1, name: "Grupo 1", img: { ImgAvatar } },
        { id: 2, name: "Grupo 2", img: { ImgAvatar } },
        { id: 3, name: "Grupo 3", img: { ImgAvatar } },
        { id: 4, name: "Grupo 4", img: { ImgAvatar } },

      ];
    
  return (
    <Box>
        
        {groups.map((group) => (
                  <ListItem 
                   sx={{ borderBottom: "2px  solid",
                    borderColor:'#C1BBEB',
                    width: "443px",
                    height: "80px",
                    marginLeft:'35px',
                    display:'flex'
                   }}
                    key={group.id}
                    onClick={() => handleChatSelect(group)}
                  >
                    <ImgAvatar src={group.img}  sx={{marginLeft:'40px'}}/>

                    <ListItemText   sx={{  width: "16px",marginLeft:'20px',marginTop:'10px' }}>
                    <Stack direction="column">
              
              <Typography variant="subtitle1"
              sx={{marginLeft:'10px'}} >{group.name}</Typography>
              <Typography
                component='p'
                sx={{
                  fontSize: '14px',
                  color: '#777777',
                  marginLeft: '10px'
                }}
              >
                Lorem ipsum...
              </Typography>
            </Stack>
                   </ListItemText>
           <Typography
           sx={{
            fontFamily:'poppins',
            fontSize: '14px',
            color: '#777777',
           }}>
             {lastMessage? lastMessage : ''}
            </Typography> 
                    <Divider />
                  </ListItem>
                ))}
    </Box>
  )
}

export default Groups


