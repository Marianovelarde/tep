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
                gap: '2rem',
                paddingTop: '1rem',
                paddingBottom: '2rem',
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
                    width: '75%'
                }}
            >
                Fill in the blanks with the appropriate words from the word bank
            </Typography>
            <Box sx={{ justifyContent: 'center', alignItems: 'center', width: '65%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box
                        sx={{ width: '85%', height: '15rem', marginBottom: '0.5rem' }}
                        component="img"
                        src={ejercicio3}
                        alt="Living Room Image"
                    />
                </Box>
            </Box>

            {/* Pregunta 1 */}
            <Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>1.</b> Describe the living room. What furniture can you see? What colors are used in the room?
                </Typography>
                <TextField
                    variant="standard"
                    size="small"
                    sx={{ width: '100%', fontWeight: 400 }}
                    onChange={(e) => changeAnswer(0, e.target.value)}
                />
            </Box>

            {/* Pregunta 2 */}
            <Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>2.</b> How do you think the view from the window might look? What clues can you see in the image?
                </Typography>
                <TextField
                    variant="standard"
                    size="small"
                    sx={{ width: '100%', fontWeight: 400 }}
                    onChange={(e) => changeAnswer(1, e.target.value)}
                />
            </Box>

            {/* Pregunta 3 */}
            <Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>3.</b> What activities can you do in this living room?
                </Typography>
                <TextField
                    variant="standard"
                    size="small"
                    sx={{ width: '100%', fontWeight: 400 }}
                    onChange={(e) => changeAnswer(2, e.target.value)}
                />
            </Box>

            {/* Pregunta 4 */}
            <Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>4.</b> Imagine cooking in the kitchen. What kitchen appliances can you identify?
                </Typography>
                <TextField
                    variant="standard"
                    size="small"
                    sx={{ width: '100%', fontWeight: 400 }}
                    onChange={(e) => changeAnswer(3, e.target.value)}
                />
            </Box>

            {/* Pregunta 5 */}
            <Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>5.</b> How does this apartment make you feel? Why do you think that is?
                </Typography>
                <TextField
                    variant="standard"
                    size="small"
                    sx={{ width: '100%', fontWeight: 400 }}
                    onChange={(e) => changeAnswer(4, e.target.value)}
                />
            </Box>

            {/* Pregunta 6 */}
            <Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                    <b>6.</b> Compare this modern apartment to your own living space. What are the similarities and differences?
                </Typography>
                <TextField
                    variant="standard"
                    size="small"
                    sx={{ width: '100%', fontWeight: 400 }}
                    onChange={(e) => changeAnswer(5, e.target.value)}
                />
            </Box>

        </Box>
    );
}
