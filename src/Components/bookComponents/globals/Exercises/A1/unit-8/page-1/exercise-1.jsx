import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import ejercicio1 from '@/assets/modalMedia/A1/unit-8/exercise1-unit-8.png'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-8/UNIT_8_Track_16.mp3'

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 100,
    height: 100,
    bgcolor: '#164773',
    boxShadow: 24,
    padding: '20px',
}

export default function BasicModal({ exercise }) {
    const [open, setOpen] = React.useState(false)
    const handleClose = () => setOpen(false)
    const handleClick = () => setOpen(true)
    return (
        <>
            <MenuItem onClick={handleClick}>
                <ListItemIcon>
                    <QuizIcon fontSize='small' />
                </ListItemIcon>
                <ListItemText>{exercise.title}</ListItemText>
            </MenuItem>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby='modal-modal-title'
                aria-describedby='modal-modal-description'
            >
                <ModalExercises close={handleClose} Content={Content} exerciseTitle={'1.-LISTEN AND PRACTICE'} />
            </Modal>
        </>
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
