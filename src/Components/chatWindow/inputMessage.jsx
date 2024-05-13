import React from 'react'
import {Button }from '@mui/material';
import SendIcon from "@mui/icons-material/Send";
import AttachmentOutlinedIcon from "@mui/icons-material/AttachmentOutlined";
import {InputAdornment,OutlinedInput} from '@mui/material';

export default function InputMessage  ({message,handleKeyPress,handleSendMessage,setMessage})  {
  return (
    <OutlinedInput
              placeholder="  Escribe tu mensaje"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              fullWidth
              onKeyPress={handleKeyPress}
              sx={{
                borderRadius: "25px",
              }}
              endAdornment={
                <InputAdornment>
                  <AttachmentOutlinedIcon
                    sx={{ transform: "rotate(120deg)", margin: "0px 15px" }}
                  />
                  <Button
                    sx={{
                      padding: "10px",
                      borderRadius: "40px",
                      backgroundColor: "#2ea4fe",
                      padding: "9px 19px 9px 19px",
                      gap: "8px",
                    }}
                    onClick={handleSendMessage}
                  >
                    Enviar
                    <SendIcon />
                  </Button>
                </InputAdornment>
              }
            />
  )
}
