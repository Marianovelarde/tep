import { Box, Typography } from '@mui/material'
import React from 'react'
import foco from '../../../../../assets/ImgLibro1/Unit1/ImgFocopg8.svg'
const TotalTip = ({text}) => {
  return (
    <Box sx={{display:'flex',alignItems:'end',position:'absolute',top:0,gap:'0.2rem'}}>
        <Typography sx={{fontSize:'0.9375rem',height:'1.125rem',fontWeight:600,paddingBottom:'0.75rem'}}>
            {text}
        </Typography>
        <img src={foco} alt=""/>
    </Box>

  )
}

export default TotalTip