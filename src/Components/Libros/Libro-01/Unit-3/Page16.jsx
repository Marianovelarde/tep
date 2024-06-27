import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page16_1.png'
import imagen2 from '../../../../assets/imgBookPages/page16_2.png'

const Page16 = () => {
  return (
    <Stack sx={{ width: '630px',position:'relative', background: 'linear-gradient(to bottom, #FFFFFF,#A0C3FF)', height: '842px', position: 'relative', border: 1, display: 'flex', flexDirection: 'column' }}>
      <img style={{ width: '630px', height: '371px' }} src={imagen1} alt="" />
      <Box sx={{ width: '182px', height: '59px', position: 'absolute', bgcolor: '#D9E8FF', borderTopRightRadius: '40px', borderBottomRightRadius: '40px' }}>
        <Typography sx={{ height: '43px', fontSize: '35px', fontWeight: 700, fontStyle: 'italic', marginTop: '7.92px', marginLeft: '32.06px' }}>
          Unit 3:
        </Typography>
      </Box>
      <Box sx={{ width: '357.62px', height: '56.31px', bgcolor: '#D9E8FF', borderRadius: '50px', position: 'absolute', top: '345px', left: '135px' }}>
        <Typography sx={{ fontWeight: 700, fontSize: '35px', marginLeft: '37px', fontStyle: 'italic' }}>
          Food and Drink
        </Typography>
      </Box>
      <Box sx={{ width: '518.58px', height: '353.88px', borderRadius: '20px', bgcolor: '#102239', transform: 'rotate(-3.84deg)', position: 'absolute', top: '415px', left: '55px' }}>

      </Box>
      <Box sx={{zIndex:1, marginTop: '51px', width: '484px', minHeight: '334px', bgcolor: 'white', borderRadius: '20px', marginLeft: '68px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
        <img style={{ width: '436px', height: '188px', borderRadius: '25px' }} src={imagen2} alt="" />
        <Typography sx={{ fontSize: '15px', fontWeight: 400, width: '436px', height: '90px', lineHeight: '18.29px' }}>
          Comfort food makes people feel happy. It is usually warm and easy to eat. Many people like comfort food when they are sad or cold. For some, comfort food is soup or pasta. It often tastes good and reminds people of home. Comfort food is different for everyone.
        </Typography>
      </Box>

      <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px',height:'15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>22</Typography>
            </Box>

    </Stack>
  )
}

export default Page16