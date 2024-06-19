import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import ModalExercises from '../../../../Libro01/Unit-01/ModalExercises'
import imagen1 from '../../../../assets/imgBookPages/page80_1.png'
import imagen2 from '../../../../assets/imgBookPages/page80_2.png'


const page80 = () => {
  return (
    <Stack sx={{ width: '630px', height: '842px', border: 1, paddingTop: '30px', paddingX: '30px' }}>

      {/* actividad 1 */}
      <Box component="section" sx={{ height: '50%', display: 'flex', alignItems: 'center', flexDirection: 'column' }}>

        {/* titulo: Vocabulary exercises conteiner */}
        <Box sx={{ width: '100%',minHeight: '41px', bgcolor: '#D9E8FF', borderRadius: '30px', display: 'flex', alignItems: 'center' }}>
          <Typography variant="h6" component="h2" sx={{ color: '#164773', fontWeight: 700, ml: '25px',fontSize:'20px' }}>
            2. Vocabulary Exercise:
          </Typography>
        </Box>

        {/* ejercicio */}
        <Box component="article" sx={{ height: '100%', width: '100%', bgcolor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Actividad */}
          <Stack sx={{ height: '330px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>

            {/* match grettings y boton modal */}
            <Stack sx={{ width: '303.7px', height: '39px', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 2 }}>
              <Stack sx={{ width: '27px', height: '28px', border: '1px' }}>
                <img src="" width='100%' height='100%' alt="" />
                {/* <ModalExercises/> */}
              </Stack>
              <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>
                Match Greetings with intention
              </Typography>
            </Stack>

            {/* actividad para hacer */}
            <Stack sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly' }}>
              <Box sx={{ width: '100%', height: '1/5', display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ display: 'flex', gap: 0.5, fontWeight: 700, fontSize: '12px', width: '50%' }}>
                  1.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    Good evening
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px', textAlign: 'end' }}>
                  Morning <br /> Evening
                </Typography>
              </Box>
              <Box sx={{ width: '100%', height: '1/5', display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ display: 'flex', gap: 0.5, fontWeight: 700, fontSize: '12px', width: '50%' }}>
                  2.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    Hello, how are you?
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px', textAlign: 'end' }}>
                  Anytime<br />Night
                </Typography>
              </Box>
              <Box sx={{ width: '100%', height: '1/5', display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ display: 'flex', gap: 0.5, fontWeight: 700, fontSize: '12px', width: '50%' }}>
                  3.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    "Good afternoon, it's nice to see you."
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px', textAlign: 'end' }}>
                  Afternoon<br />Anytime
                </Typography>
              </Box>
              <Box sx={{ width: '100%', height: '1/5', display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ display: 'flex', gap: 0.5, fontWeight: 700, fontSize: '12px', width: '50%' }}>
                  4.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    "Have a good night, see you tomorrow."
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px', textAlign: 'end' }}>
                  Night<br />Evening
                </Typography>
              </Box>
              <Box sx={{ width: '100%', height: '1/5', display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ display: 'flex', gap: 0.5, fontWeight: 700, fontSize: '12px', width: '50%' }}>
                  5.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    "Take care, good night!"
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px', textAlign: 'end' }}>
                  Night<br />Evening
                </Typography>
              </Box>

              {/* <ol style={{width:'50%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
                      <li>Good Evening</li>
                      <li>Hello, How are you?</li>
                      <li>"Good afternoon, it's nice to see you."</li>
                      <li>"Have a good night, see you tomorrow."</li>
                      <li>"Take care, good night!"</li>
                    </ol> */}
            </Stack>

          </Stack>

          {/* imagen */}
          <img style={{ width: '231px', height: '300px' }} src={imagen1} alt="" />
        </Box>

      </Box>




      {/* actividad 2 */}
      <Box component="section" sx={{ height: '50%', display: 'flex', alignItems: 'center', flexDirection: 'column', justifyContent: 'space-between' }}>

        {/* titulo: Grammar exercises */}
        <Box sx={{ width: '100%', minHeight: '41px', bgcolor: '#D9E8FF', borderRadius: '30px', display: 'flex', alignItems: 'center' }}>
          <Typography variant="h6" component="h2" sx={{ color: '#164773', fontWeight: 700, ml: '25px',fontSize:'20px' }}>
            3. Grammar Exercise:
          </Typography>
        </Box>

        {/* ejercicio */}
        <Box component="article" sx={{ height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingY: '40px' }}>

          {/* actividad */}
          <Box sx={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>

            {/* titulo actividad*/}
            <Stack sx={{ width: '303.7px', height: '39px', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 2 }}>
              <Stack sx={{ width: '27px', height: '28px', border: '1px' }}>
                <img src="" width='100%' height='100%' alt="" />
                {/* <ModalExercises/> */}
              </Stack>
              <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>
                Formal vs. Informal Address
              </Typography>
            </Stack>

            {/* actividad a hacer */}
            <Stack sx={{ height: '222px', width: '252px', display: 'flex', justifyContent: 'space-between', flexDirection: 'column', }}>

              <Stack>
                <Typography sx={{ fontWeight: 700, fontSize: '12px', display: 'flex', gap: 0.5 }}>
                  1.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    "Hi there! How are you doing?"
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px' }}>
                  (Informal / Formal)
                </Typography>
              </Stack>

              <Stack >
                <Typography sx={{ fontWeight: 700, fontSize: '12px', display: 'flex', gap: 0.5 }}>
                  2.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    "Good evening, Professor Smith. May I enter?"
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px' }}>
                  (Formal / Informal)
                </Typography>
              </Stack>

              <Stack >
                <Typography sx={{ fontWeight: 700, fontSize: '12px', display: 'flex', gap: 0.5 }}>
                  3.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    "Sup? Anything fun happening tonight?"
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px' }}>
                  (Informal / Formal)
                </Typography>
              </Stack>

              <Stack >
                <Typography sx={{ fontWeight: 700, fontSize: '12px', display: 'flex', gap: 0.5 }}>
                  4.
                  <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>
                    "Hey, buddy! Long time no see!"
                  </Typography>
                </Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '12px' }}>
                  (Informal / Formal)
                </Typography>
              </Stack>

            </Stack>

          </Box>

          {/* imagen */}
          <img style={{ width: '231px', height: '263px' }} src={imagen2} alt="" />

        </Box>

        {/* paginacion */}
        <Box sx={{ width: '100%', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography sx={{ fontWeight: 600, fontSize: '12px' }}>
            3
          </Typography>
        </Box>

      </Box>

    </Stack>
  )
}

export default page80
