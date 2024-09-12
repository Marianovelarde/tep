import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button, Stack, TextField } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import ejercicio2 from '@/assets/modalMedia/A1/unit-8/exercise2-unit-8.png'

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
                <ModalExercises close={handleClose} Content={Content} exerciseTitle={'3.- READ THE FOLLOWING CONVERSATION BETWEEN TWO FRIENDS DISCUSSING A PARTY THEY ATTENDED LAST WEEKEND '} />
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
                sx={{ fontSize: '12px', color: '#000' }}
            >
                - Choose 'was' or 'were' to correctly complete the sentences. <br />
                - Discuss your answers with a partner and practice saying the conversation aloud.
            </Typography>            <Box sx={{ justifyContent: 'center', alignItems: 'center', width: '65%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box
                        sx={{ width: '85%', height: '15rem', marginBottom: '0.5rem' }}
                        component="img"
                        src={ejercicio2}
                        alt="exercise image"
                    />
                </Box>

                <Box sx={{ width: '100%', textAlign: 'left', justifyContent: 'center', marginTop: '1rem' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <strong style={{ color: 'orange', fontWeight: 'bold' }}>Emma:</strong> Hey, Max! How{' '}
                        <TextField variant="standard" size="small" sx={{ width: '65px' }} />
                        {' '}you? I didn't see you after the party last weekend.
                    </Typography>
                    <Typography sx={{ fontSize: '14px', mt: 1, fontWeight: '400' }}>
                        <strong style={{ color: 'blue', fontWeight: 'bold' }}>Max:</strong> Hi, Emma! I{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}fine, thanks. I{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}just a bit tired, so I left early. How{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}the end of the party?
                    </Typography>
                    <Typography sx={{ fontSize: '14px', mt: 1, fontWeight: '400' }}>
                        <strong style={{ color: 'orange', fontWeight: 'bold' }}>Emma:</strong> It{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}amazing! There{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}so many people dancing. The music{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}great, wasn't it?
                    </Typography>

                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <strong style={{ color: 'orange', fontWeight: 'bold' }}>Emma:</strong> Hey, Max! How{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}you? I didn't see you after the party last weekend.
                    </Typography>
                    <Typography sx={{ fontSize: '14px', mt: 1, fontWeight: '400' }}>
                        <strong style={{ color: 'blue', fontWeight: 'bold' }}>Max:</strong> Hi, Emma! I{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}fine, thanks. I{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}just a bit tired, so I left early. How{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}the end of the party?
                    </Typography>
                    <Typography sx={{ fontSize: '14px', mt: 1, fontWeight: '400' }}>
                        <strong style={{ color: 'orange', fontWeight: 'bold' }}>Emma:</strong> It{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}amazing! There{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}so many people dancing. The music{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}great, wasn't it?
                    </Typography>

                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <strong style={{ color: 'orange', fontWeight: 'bold' }}>Emma:</strong> Hey, Max! How{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}you? I didn't see you after the party last weekend.
                    </Typography>
                    <Typography sx={{ fontSize: '14px', mt: 1, fontWeight: '400' }}>
                        <strong style={{ color: 'blue', fontWeight: 'bold' }}>Max:</strong> Hi, Emma! I{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}fine, thanks. I{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}just a bit tired, so I left early. How{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}the end of the party?
                    </Typography>
                    <Typography sx={{ fontSize: '14px', mt: 1, fontWeight: '400' }}>
                        <strong style={{ color: 'orange', fontWeight: 'bold' }}>Emma:</strong> It{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}amazing! There{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}so many people dancing. The music{' '}
                        <TextField variant="standard" size="small" sx={{ width: '50px' }} />
                        {' '}great, wasn't it?
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
}
