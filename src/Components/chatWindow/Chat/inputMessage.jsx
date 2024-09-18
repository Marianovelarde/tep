import React from 'react'
import {Button, }from '@mui/material';
import SendIcon from "@mui/icons-material/Send";
import AttachmentOutlinedIcon from "@mui/icons-material/AttachmentOutlined";
import {InputAdornment,OutlinedInput} from '@mui/material';
import {useMediaQuery,useTheme} from '@mui/material';

export default function InputMessage  ({message,handleKeyPress,handleSendMessage,setMessage})  {

  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <OutlinedInput
              placeholder="  Escribe tu mensaje"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              fullWidth
              onKeyPress={handleKeyPress}
              sx={{
                borderRadius: "25px",
                height:{xs:'42px',md:'70px'},
                marginTop : '0px',
                marginBottom: '15px'
              
              }}
              endAdornment={
                <InputAdornment position='end'>
                  <AttachmentOutlinedIcon
                    sx={{ transform: "rotate(120deg)", margin: "0px 15px" }}
                  />
                  <Button
                    sx={{
                    //  padding: "10px",
                      borderRadius: "40px",
                      backgroundColor: "#2ea4fe",
                      padding:{ xs: '3px 10px 1px 19px' ,md: "9px 19px 9px 19px"},
                      gap: "8px",
                      marginRight:'-10px',
                      width:{xs:'80px'},
                      fontSize:{xs:'11px',md:'15px'}
                    }}
                    onClick={handleSendMessage}
                  >
                    Enviar
                    <SendIcon  sx={{ width:{xs:'10px'},
                      fontSize:{xs:'11px'}}}/>
                  </Button>
                </InputAdornment>
              }
            />
  )
}
