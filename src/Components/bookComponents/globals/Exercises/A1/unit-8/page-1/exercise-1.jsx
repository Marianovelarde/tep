import Box from '@mui/material/Box'
import * as React from 'react'
import { Typography } from '@mui/material'
import { useState } from 'react'
import ejercicio1 from '@/assets/modalMedia/A1/unit-8/exercise1-unit-8.png'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-8/UNIT_8_Track_16.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u8-p1-e1'
const exerciseNum = 1
const exerciseTitle ='1.- Listen and practice'

export default function BasicModal({ exercise }) {
    const [open, setOpen] = React.useState(false)
    const handleClose = () => setOpen(false)
    const handleClick = () => setOpen(true)
    return (
      <ModalContainer
      open={open}
      handleClick={handleClick}
      handleClose={handleClose}
      exercise={exercise}
      exerciseTitle={exerciseTitle}
      Content={Content}
      formId={formId}
      exerciseNum={exerciseNum}
    />
    )
}

export function Content() {
    const [answer, setAnswer] = useState([]);
  
    const changeAnswer = (index, ans) => {
      const arrayAnswers = [...answer];
      arrayAnswers[index] = ans;
      setAnswer(arrayAnswers);
    };
  
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          paddingTop: '1rem',
          paddingBottom: '2rem',
          alignItems: 'center',
          maxWidth: '90vw', // Ajusta el ancho máximo al 90% del viewport
          maxHeight: '60vh', // Ajusta la altura máxima al 80% del viewport
          overflowY: 'auto', // Permite el scroll si el contenido es mayor al tamaño del modal
        }}
      >
        <Box sx={{ justifyContent: 'center', alignItems: 'center', width: '65%' }}>
          <Box sx={{ display: 'flex', justifyContent :'center'}}>
            <Box
              sx={{ width: '85%', height: '15rem', marginBottom:'0.5rem'}}
              component="img"
              src={ejercicio1}
              alt=""
            />
          </Box>
          <AudioPlayer archive={audio} />
          </Box>

          <Box sx={{ width: '65%', textAlign: 'left', justifyContent:'center' }}>
            <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
              <span style={{ color: 'blue' }}> <b>Alex:</b> </span> "Hi, Maria. How was your weekend?"
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
              <span style={{ color: 'orange' }}><b>Maria:</b></span> "Hello, Alex. It was quite relaxing. I spent time gardening."
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
              <span style={{ color: 'blue' }}><b>Alex:</b></span> "Did you do anything on Saturday?"
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
              <span style={{ color: 'orange' }}><b>Maria:</b></span> "Yes, I visited a friend in the morning and cooked a new recipe for dinner."
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
              <span style={{ color: 'blue' }}><b>Alex:</b></span> "Sounds nice. What about Sunday?"
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
              <span style={{ color: 'orange' }}><b>Maria:</b></span> "On Sunday, I read a book and then went for a long walk in the park."
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
              <span style={{ color: 'blue' }}><b>Alex:</b></span> "Lovely! I should have joined you for the walk."
            </Typography>
            <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
              <span style={{ color: 'orange' }}><b>Maria:</b></span> "Definitely! Next time, I'll invite you."
            </Typography>
          </Box>
      </Box>
    );
  }
