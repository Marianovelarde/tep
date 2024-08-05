import { Box, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'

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
      sx={{ width: "630px", height: "842px", border: 1, position: "relative" }}

    >
      <Stack sx={{ display: "flex", flexDirection: "row", ml: "40px" }}>

        <h3 className="blueTitleWBG" style={{ display: "inline-block", marginTop: "43px", padding: "8px 0px 8px 30px", width: "380px" }}>
          3.- The weather and the seasons
        </h3>

      </Stack>

      <Stack sx={{ display: 'flex', flexDirection: 'row', ml: '40px' }}>
        <Stack sx={{ alignItems: 'center' }}>

          <img src={ImgSummer} alt='' style={{ width: '138px', height: '207px' }} />
          <Typography sx={{ mt: '15px' }}>Summer</Typography>
        </Stack>
        <Stack sx={{ alignItems: 'center' }}>
          <img src={ImgSpring} alt='' style={{ width: '138px', height: '207px' }} />
          <Typography sx={{ mt: '15px' }}>Spring</Typography>
        </Stack >
        <Stack sx={{ alignItems: 'center' }}>

          <img src={ImgAutum} alt='' style={{ width: '138px', height: '207px' }} />
          <Typography sx={{ mt: '15px' }}>Autumn</Typography>
        </Stack>
        <Stack sx={{ alignItems: 'center' }}>

          <img src={ImgWinter} alt='' style={{ width: '138px', height: '207px' }} />
          <Typography sx={{ mt: '15px' }}>Winter</Typography>
        </Stack>

      </Stack>

      <Stack sx={{ display: "flex", flexDirection: "row", ml: "40px" }}>

        <h3 className="blueTitleWBG" style={{ display: "inline-block", padding: "8px 0px 8px 30px", width: "460px" }}>
          4.- Reading Activity: A Week of Weather
        </h3>

      </Stack>

      <Stack sx={{ width: '561px', mb: '26px', ml: '40px' }}>
        <Typography sx={{ fontWeight: 400, fontSize: "12px" }}>
          Read the descriptions of weather conditions
          for each day of the week below. Pay close  attention to the vocabulary words that describe the weather.
          You will use the information from  these texts to complete True or False statements and a sentence completion task that follows.
        </Typography>
      </Stack>

      <Stack sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-evenly', ml: '40px', width: '268px' }}>
        <Stack>
          <Typography sx={{ fontSize: "12px" }}>1. Monday - Maria in Moscow: </Typography>
          <Typography sx={{ width: '268px', fontWeight: 400, fontSize: "12px", textAlign: 'justify' }}>The day was exceptionally cold. I could see my breath turn to mist in the air. Snowflakes fell  gently, covering the streets in a soft, snowy blanket.
            Everyone was bundled up in thick coats  and scarves. </Typography>


          <Typography sx={{ m: '40px 0px 5px' }}>2. Tuesday - David in Dublin: </Typography>
          <Typography sx={{ width: '268px', fontWeight: 400, fontSize: "12px", textAlign: 'justify', mr: '34px' }}>It was a typical rainy day here. The mild air was filled with the smell of wet earth as people  hurried along under their umbrellas. Occasionally, the wind would gust, turning the rain  sideways. </Typography>
        </Stack>
        <Stack>
          <img src={ImgWoman} alt='fotos' style={{ width: '258px', height: '120px', }} />
          <img src={ImgCouple} alt='fotos' style={{ width: '258px', height: '120px', marginTop: '26px' }} />

        </Stack>
      </Stack>
      <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
        <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>96</Typography>
      </Box>


    </Stack>
  )
}