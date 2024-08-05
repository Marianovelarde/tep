import { Box, Typography } from '@mui/material'
import React from 'react'

const SubTitleAndModal = ({text,w='100%'}) => {
  return (
    <Box sx={{display:'flex',gap:'0.5rem',alignItems:'center'}}>
        <ModalExercises/>
        <Box sx={{width: w ,bgcolor:'#D9E8FF',display:'flex',alignItems:'center',borderRadius:'20px',p:'0.75rem'}}>
            <Typography sx={{fontSize:'1.25rem',fontWeight:700,color:'#164773',lineHeight:'1.5rem',paddingLeft:'0.5rem'}}>
                {text}
            </Typography>
        </Box>
    </Box>
  )
}

export default SubTitleAndModal