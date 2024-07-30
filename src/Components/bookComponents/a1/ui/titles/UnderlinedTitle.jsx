import { Box, Typography } from '@mui/material'
import React from 'react'

const UnderlinedTitle = ({text,w='16.875rem',lineColor='#D9E8FF'}) => {
  return (
    <Box sx={{borderBottom:`0.25rem solid  ${lineColor}`,width: w}}>
        <Typography sx={{paddingBottom:'0.5rem',paddingLeft:'0.3rem',fontSize:'0.75rem',fontWeight:600}}>
            {text}
        </Typography>
    </Box>
  )
}

export default UnderlinedTitle