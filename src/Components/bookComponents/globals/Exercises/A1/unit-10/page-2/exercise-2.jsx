import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, TextField } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import ejercicio1 from '@/assets/modalMedia/A1/unit-10/exercise1-unit-10.png'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-10/Unit_10_Traack_20.mp3'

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
                <ModalExercises close={handleClose} Content={Content} exerciseTitle={'CONVERSATION'} />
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
                maxWidth: '90vw',
                maxHeight: '60vh',
                overflowY: 'auto',
            }}
        >
            {/* Título del ejercicio */}
            <Typography
                sx={{
                    fontSize: '13px',
                    fontWeight: '400',
                    width: '75%'
                }}
            >
                Fill in the blanks with the appropriate words from the word bank
            </Typography>

            {/* Lista de palabras */}
            <Typography
                sx={{
                    fontSize: '14px',
                    fontWeight: '400',
                }}
            >
                <b> 1. Apartment | 2. Sofa | 3. Coffee Table | 4. Window | 5. Living Room | 6. Bed <br />
                    7. Bedroom | 8. Next to | 9. Wardrobe | 10. Under</b>
            </Typography>

            {/* Preguntas con espacios en blanco */}
            <Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>1.</b> I have a cozy <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} /> with a great view of the city.
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>2.</b> In the <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} />, there's a comfortable  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} /> where I like to read.
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>3.</b> I put my magazines on the  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} />   <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} /> sofa.
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>4.</b> My  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} /> has a large  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} /> that lets in plenty of sunlight.
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>5.</b> I placed my new  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} />  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} /> the bedside table in my  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} />.
                </Typography>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>6.</b> There is a spacious  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} /> for clothes  <TextField variant="standard" size="small" sx={{ width: '120px', fontWeight: 400 }} /> my bed.
                </Typography>
            </Box>
        </Box>
    );
}

