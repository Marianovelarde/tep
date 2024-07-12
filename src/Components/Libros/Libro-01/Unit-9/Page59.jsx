import { Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import ImgSummer from '../../../../assets/ImgLibro1/Unit-9/ImgSummer.png'
import ImgSpring from '../../../../assets/ImgLibro1/Unit-9/ImgSpring.png'
import ImgAutum from '../../../../assets/ImgLibro1/Unit-9/ImgAutum.png'
import ImgWinter from '../../../../assets/ImgLibro1/Unit-9/ImgWinter.png'
import ImgWoman from '../../../../assets/ImgLibro1/Unit-9/ImgWoman.png'
import ImgCouple from '../../../../assets/ImgLibro1/Unit-9/ImgCouple.png'


export default function Page59() {

    const theme = useTheme();
    const md = useMediaQuery(theme.breakpoints.down("md"));
    const xs = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "1000px",
        border: "1px solid lightgray",
        p: "35px 0px 5px",
        maxWidth: md ? "100%" : "1800px",
      }}
    >
      <Stack sx={{ display: "flex", flexDirection: "row", ml: "40px" }}>
    
        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "600px",
            height: "50px",
            p: "10px",
            m:'0px 40px'
          }}
        >
          <Typography

            sx={{
              fontSize: "25px",
              m: "5px 25px",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            3.- THE WEATHER AND THE SEASONS
          </Typography>
        </Stack>
      </Stack>

      <Stack  sx={{display:'flex',flexDirection:'row',m:'35px auto'}}>
        <Stack sx={{alignItems:'center'}}>

        <img src={ImgSummer} alt='' style={{width:'200px'}}  />
        <Typography sx={{mt:'15px'}}>Summer</Typography>
        </Stack>
        <Stack sx={{alignItems:'center'}}>
        <img src={ImgSpring} alt='' style={{width:'200px'}}  />
        <Typography sx={{mt:'15px'}}>Spring</Typography>
        </Stack >
        <Stack sx={{alignItems:'center'}}>

        <img src={ImgAutum} alt='' style={{width:'200px'}}  />
        <Typography  sx={{mt:'15px'}}>Autumn</Typography>
        </Stack>
        <Stack sx={{alignItems:'center'}}>

        <img src={ImgWinter} alt='' style={{width:'200px'}}  />
        <Typography  sx={{mt:'15px'}}>Winter</Typography>
        </Stack>

      </Stack>

      <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "780px",
            height: "50px",
            p: "10px",
            m: "0px 60px",
          }}
        >
          <Typography

            sx={{
              fontSize: "25px",
              m: "5px 25px",
              color: "#164773",
              fontWeight: 800,
            }}
          >
           4.- READING ACTIVITY: A WEEK OF WHEATER
          </Typography>
        </Stack>

        <Stack sx={{width:'840px',m:'25px auto'}}>
          <Typography  sx={{fontWeight:400}}>
          Read the descriptions of weather conditions
           for each day of the week below. Pay close  attention to the vocabulary words that describe the weather.
           You will use the information from  these texts to complete True or False statements and a sentence completion task that follows.
          </Typography>
        </Stack>

        <Stack sx={{display:'flex',flexDirection:'row',justifyContent:'space-evenly'}}>
          <Stack>
            <Typography sx={{m:'40px 0px 5px'}}>1. Monday - Maria in Moscow: </Typography>
            <Typography sx={{width:'350px',fontSize:'14px',fontWeight:400}}>The day was exceptionally cold. I could see my breath turn to mist in the air. Snowflakes fell  gently, covering the streets in a soft, snowy blanket.
               Everyone was bundled up in thick coats  and scarves. </Typography>


               <Typography sx={{m:'40px 0px 5px'}}>2. Tuesday - David in Dublin: </Typography>
            <Typography sx={{width:'350px',fontSize:'14px',fontWeight:400}}>It was a typical rainy day here. The mild air was filled with the smell of wet earth as people  hurried along under their umbrellas. Occasionally, the wind would gust, turning the rain  sideways. </Typography>
          </Stack>
          <Stack>
            <img src={ImgWoman} alt='fotos' style={{width:'350px',marginTop:'25px'}} />
            <img src={ImgCouple} alt='fotos' style={{width:'350px',marginTop:'25px'}} />

          </Stack>
        </Stack>

      

      </Stack>
  )
}