import { Stack, Typography, Box } from '@mui/material'
import React from 'react'
import ImgHouse from '../../../../assets/ImgLibro1/Unit-10/ImgHouse.png'
import ImgLiving1 from '../../../../assets/ImgLibro1/Unit-10/ImgLiving1.png'
import ImgCocina from '../../../../assets/ImgLibro1/Unit-10/ImgCocina.png'



export default function Page153() {

  const house = [
    '• How big is it?',
    '• How many rooms does it have?',
    '• What is in the garden?',
    '• Why do you like it?'

  ]

  const bedroom = [
    '• What color are the walls?',
    '• What furniture do you have?',
    '• What do you like about your bedroom?'
  ]

  return (
    <Stack
      sx={{

        width: "630px",
        height: "842px",
        border: "1px solid ",
      }}
    >
      <Box sx={{
        width: "552px",
        ml: "33px"
      }}>
        <Stack sx={{ m: 'auto 0px' }} >
        </Stack>

        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "295px",
            height: "41px",
            p: "6px",
            m: '46px 20px 24px 0px'
          }}
        >
          <Typography

            sx={{
              fontSize: "20px",
              m: "auto",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            4.- SPEAKING EXERCISE
          </Typography>
        </Stack>
        <Stack sx={{ bgcolor: '#FFEAB5', height: '167px', width: "513px", justifyContent: "center" }}>
          <Typography sx={{ ml: "18px" }} >
            1. Describe Your Dream House:</Typography>
          {
            house.map((item, index) =>
              <Typography key={index} sx={{ fontWeight: '500', m: '0px 0px 0px 16px' }}> {item}</Typography>
            )}
        </Stack>

        <Stack sx={{ bgcolor: '#FFEAB5', mt: "33px", height: '167px', width: "513px", justifyContent: "center" }}>
          <Typography sx={{ ml: "18px" }} >
            2.
            Describe Your Bedroom:</Typography>
          {
            bedroom.map((item, index) =>
              <Typography key={index} sx={{ fontWeight: '500', m: '0px 0px 0px 16px' }}> {item}</Typography>
            )}
        </Stack>

      </Box>
      <Stack sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around', overflow: "hidden", width: "630px",zIndex:1  }}>
        <img src={ImgCocina} alt='imagen' style={{ position: "relative", right: "4px", bottom: "-8px", width: '188px', height: '316px', marginRight: '25px', marginTop: '40px' }} />
        <img src={ImgLiving1} alt='imagen' style={{ position: "relative", right: "8px", top: "6px", width: '231px', height: '313px', marginTop: '35px' }} />
        <img src={ImgHouse} alt='imagen' style={{ position: "relative", right: "0px", top: "36px", width: '243px', height: '352px', marginTop: '-30px', marginLeft: '-55px' }} />
        <Box
            sx={{
              textAlign: "center",
              position: "absolute",
              bottom: "150px",
              

            }}
          >
            <Typography sx={{ fontSize: "12px", fontWeight: 600, color:"#ffffff" }}>107</Typography>
          </Box>
      </Stack>
    </Stack>
  )
}