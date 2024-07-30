import { Box, Typography } from '@mui/material'
import React from 'react'
import ModalExercises from '../../../../ModalExercises/ModalExercises'
 import Volume from '../../../../../assets/imgBookPages/blueVolume.png'
const ModalActivitySound = ({text,textWidth = 'auto',hasVolume=false}) => {

    ///hasVolume muestra o no el icono del volumen 
  return (
    <Box sx={{display:'flex',gap:'1rem',alignItems:'center'}}>
        <ModalExercises/>
        <Typography sx={{fontSize:'0.75rem',fontWeight:600,width:textWidth,lineHeight:'0.9rem'}}>
            {text}
        </Typography>
        {hasVolume && <img style={{paddingLeft:'0.2rem',height:'1.125rem',width:'1.125rem'}} src={Volume} alt="" />}
    </Box>
  )
}

export default ModalActivitySound