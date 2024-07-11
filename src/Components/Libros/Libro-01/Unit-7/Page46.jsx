import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page46_1.png'
import imagen2 from '../../../../assets/imgBookPages/page46_2.png'

const Page46 = () => {
  return (
    <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative', backgroundImage: `url(${imagen1})` }}>
      <Box sx={{ width: '195px', height: '59px', position: 'absolute', bgcolor: '#D9E8FF', borderTopRightRadius: '40px', borderBottomRightRadius: '40px' }}>
        <Typography sx={{ height: '43px', fontSize: '35px', fontWeight: 700, fontStyle: 'italic', marginTop: '7.92px', marginLeft: '32.06px' }}>
          Unit 7:
        </Typography>
      </Box>
      <Box sx={{ width: '444.88px', height: '65.01px', bgcolor: '#D9E8FF', borderRadius: '50px', position: 'absolute', top: '206.62px', left: '93.4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography sx={{ fontWeight: 700, fontSize: '35px', fontStyle: 'italic', lineHeight: '42.67px' }}>
          Shopping and Fashion
        </Typography>
      </Box>

      <Box sx={{ width: '521px', height: '417px', bgcolor: '#D9E8FF', borderRadius: '20px', position: 'absolute', left: '54px', top: '334px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <img style={{ width: '271px', height: '187px', marginTop: '17px' }} src={imagen2} alt="" />
        <Box sx={{ width: '455px', marginTop: '16px' }}>
          <Typography sx={{ height: '15px', fontWeight: 600, fontSize: '12px', lineHeight: '14.63px', textAlign: 'justify', marginLeft: '9px' }}>
            Reading:
          </Typography>
          <Box sx={{ width: '445px', border: '2px solid #FFFFFF', marginTop: '9px' }}></Box>
          <Typography sx={{ fontWeight: 400, fontSize: '12px', lineHeight: '14.63px', textAlign: 'justify', marginTop: '10px', marginLeft: '5px' }}>
            Shopping for clothes and fashion today is easy and fun. People visit shops or big malls to buy new clothes like shirts, dresses, and jeans. They also look for accessories like hats and bags. Many people enjoy trying on different styles to see what looks good. Some prefer shopping online, where they can choose clothes from websites and get them delivered to their homes.
          </Typography>
        </Box>
      </Box>

      <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
        <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>70</Typography>
      </Box>
    </Stack>
  )
}

export default Page46