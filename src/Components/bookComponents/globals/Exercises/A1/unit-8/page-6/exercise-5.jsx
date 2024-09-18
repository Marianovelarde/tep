import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button, Stack, TextField } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import ejercicio2 from '@/assets/modalMedia/A1/unit-8/exercise2-unit-8.png'
import { Margin } from '@mui/icons-material'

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
                <ModalExercises close={handleClose} Content={Content} exerciseTitle={'8.- READING COMPREHENSION '} />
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
           <Box sx={{ width: '60%', textAlign: 'center' }}>
    <Typography
      sx={{
        fontSize: '15px',
        fontWeight: 'bold',
        paddingBottom: '1rem',
      }}
    >
      The Story of a Young Artist
    </Typography>
    <Typography
      sx={{
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '1.5',
        textAlign: 'justify', // Ajuste de texto justificado para mayor orden
        paddingBottom: '1rem',
      }}
    >
      Maria was born in a small coastal town in Spain. The colorful streets, lively markets, and sunny beaches were part of her everyday life. She loved painting and often spent her afternoons by the sea, capturing the beauty of her surroundings on canvas. Her friends and family admired her talent.
    </Typography>
    <Typography
      sx={{
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '1.5',
        textAlign: 'justify',
        paddingBottom: '1rem',
      }}
    >
      When Maria was ten, she won a local art competition, which encouraged her to pursue her passion further. At school, her art teacher noticed her skills and provided extra lessons. She experimented with different styles and materials, always eager to learn more.
    </Typography>
    <Typography
      sx={{
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '1.5',
        textAlign: 'justify',
      }}
    >
      As a teenager, Maria had her first exhibition at a local gallery. It was a success, and she sold several paintings. She decided to study fine arts in Madrid to develop her skills. Now, Maria works as a professional artist and occasionally teaches art classes to children, inspiring the next generation.
    </Typography>
  </Box>
            <Typography sx={{ fontSize: '14px', fontWeight: '400', width: '85%' }}>
                Number these events in Maria's life from 1 (first) to 6 (last).
            </Typography>
            <Box sx={{ width: '70%', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>

                {[
                    { id: <b>'a'</b>, text: 'Maria had her first exhibition.' },
                    { id: <b>'b'</b>, text: 'She decided to study fine arts in Madrid.' },
                    { id: <b>'c'</b>, text: 'Maria was born in Spain.' },
                    { id: <b>'d'</b>, text: 'She won a local art competition.' },
                    { id: <b>'e'</b>, text: 'Maria sold several paintings.' },
                    { id: <b>'f'</b>, text: 'She spent afternoons painting by the sea.' }
                ].map((item, index) => (
                    <Box key={item.id} sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '70%' }}>
                        <Typography sx={{ fontSize: '14px', fontWeight: '400', alignItems: 'center' }}>{item.id}.</Typography>
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '3rem' }}
                            inputProps={{ maxLength: 1 }}
                        />
                        <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>{item.text}</Typography>
                    </Box>
                ))}
            </Box>
        </Box>


    );
}
