import { Box, Typography } from '@mui/material'
import React from 'react'
import ModalExercises from '../../../../ModalExercises/ModalExercises.jsx'
const CommonMistakes = ({text}) => {
    return (
        <Box sx={{ height: "2rem", width: "10rem", background: "linear-gradient(to right, #AEAEC1,#C1C1D1,#FFFFFF)",display:'flex',alignItems:'center' }}>
            <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, marginLeft: "0.75rem",lineHeight:'0.9rem' }}>
                Common Mistakes:
            </Typography>
        </Box>
    )
}

export default CommonMistakes