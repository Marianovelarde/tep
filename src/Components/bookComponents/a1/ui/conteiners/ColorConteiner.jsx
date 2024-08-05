import { Box, Typography } from '@mui/material'
import React from 'react'

const ColorConteiner = (text, w = '14rem', h = '2.75rem', textWidth = '10.5rem', option = true) => {
///Ingresando true o false a travez de la prop option cambia su color y el correct e incorrect
 
  return (
    <Box sx={{border:`2px solid ${option ? '#00C938' : '#FF462D' }`,borderRadius:'1.25rem',width:w,height:h,display:'flex',alignItems:'center',justifyContent:'center'}}>
        <Typography sx={{fontSize:'0.75rem',fontWeight:400,fontStyle:'italic',width: textW ? textW : textW,textAlign:'center'}}>
            <b style={{color:option ? '#00C938' : '#FF462D',fontWeight:600}}>{option ? 'Correct:' : 'Incorrect:'}</b> {text}
        </Typography>
    </Box>
  )
}

export default ColorConteiner