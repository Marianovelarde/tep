import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, TextField } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import ejercicio3 from '@/assets/modalMedia/A1/unit-10/exercise3-unit-10.png'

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
                <ModalExercises close={handleClose} Content={Content} exerciseTitle={'SPEAK UP!'} />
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
                gap: '1rem',
                paddingTop: '1rem',
                alignItems: 'center',
                maxWidth: '90vw', // Ajusta el ancho máximo al 90% del viewport
                maxHeight: '60vh', // Ajusta la altura máxima al 80% del viewport
                overflowY: 'auto', // Permite el scroll si el contenido es mayor al tamaño del modal
            }}
        >
            <Typography
                sx={{
                    fontSize: '13px',
                    fontWeight: '400',
                    width: '75%',
                    paddingBottom:'2rem'
                }}
            >
                Fill in the blanks with the correct form of the present continuous tense of the verbs in brackets.
            </Typography>

            {/* Pregunta 1 */}
            <Box sx={{ width: '75%', textAlign: 'left'}}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>1.</b> I <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(0, e.target.value)} /> (sit) on the sofa right now.
                </Typography>
            </Box>

            {/* Pregunta 2 */}
            <Box sx={{ width: '75%', textAlign: 'left' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>2.</b> He <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(1, e.target.value)} /> (read) a book in his bedroom.
                </Typography>
            </Box>

            {/* Pregunta 3 */}
            <Box sx={{ width: '75%', textAlign: 'left' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>3.</b> They <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(2, e.target.value)} /> (eat) dinner in the dining room.
                </Typography>
            </Box>

            {/* Pregunta 4 */}
            <Box sx={{ width: '75%', textAlign: 'left' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>4.</b> She <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(3, e.target.value)} /> (take) a bath in the bathroom.
                </Typography>
            </Box>

            {/* Pregunta 5 */}
            <Box sx={{ width: '75%', textAlign: 'left'}}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>5.</b> We <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(4, e.target.value)} /> (study) at the kitchen table.
                </Typography>
            </Box>

            {/* Pregunta 6 */}
            <Box sx={{ width: '75%', textAlign: 'left' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>6.</b> My brother <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(5, e.target.value)} /> (play) video games in the living room.
                </Typography>
            </Box>

            {/* Pregunta 7 */}
            <Box sx={{ width: '75%', textAlign: 'left' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>7.</b> The cat <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(6, e.target.value)} /> (sleep) under the bed.
                </Typography>
            </Box>

            {/* Pregunta 8 */}
            <Box sx={{ width: '75%', textAlign: 'left' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>8.</b> You <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(7, e.target.value)} /> (watch) television in the living room.
                </Typography>
            </Box>

            {/* Pregunta 9 */}
            <Box sx={{ width: '75%', textAlign: 'left'}}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>9.</b> It <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(8, e.target.value)} /> (rain) outside right now.
                </Typography>
            </Box>

            {/* Pregunta 10 */}
            <Box sx={{ width: '75%', textAlign: 'left' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>10.</b> My parents <TextField variant="standard" size="small" sx={{ width: 200, fontWeight: 400 }} onChange={(e) => changeAnswer(9, e.target.value)} /> (talk) in their bedroom.
                </Typography>
            </Box>
        </Box>
    );
}
