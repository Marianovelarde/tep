import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import ejercicio5 from '@/assets/modalMedia/A1/unit-10/exercise5-unit-10.png'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-10/Unit_10_track_22.mp3'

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
                <ModalExercises close={handleClose} Content={Content} exerciseTitle={'LISTENING'} />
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
                    width: '75%',
                    paddingBottom: '2rem'
                }}
            >
                Based on the Listening please mark true or false
            </Typography>
            <Box sx={{ justifyContent: 'center', alignItems: 'center', width: '75%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box
                        sx={{ width: '100%', height: '10rem', marginBottom: '0.5rem' }}
                        component="img"
                        src={ejercicio5}
                        alt=""
                    />
                </Box>
                <AudioPlayer archive={audio} />
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', width: '70%', gap: '0.8rem' }}>
                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>1.</b> Tom has a big table in his kitchen.

                    </Typography>
                    <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                        <Button
                            variant="contained"
                            color="success"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(0, 'True')}
                        >
                            True
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(0, 'False')}
                        >
                            False
                        </Button>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>2.</b>Tom loves cooking in his kitchen.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                        <Button
                            variant="contained"
                            color="success"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(1, 'True')}
                        >
                            True
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(1, 'False')}
                        >
                            False
                        </Button>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>3.</b> Sarah has one bedside table in her bedroom.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                        <Button
                            variant="contained"
                            color="success"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(2, 'True')}
                        >
                            True
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(2, 'False')}
                        >
                            False
                        </Button>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>4.</b> Sarah has a desk for studying in her bedroom.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                        <Button
                            variant="contained"
                            color="success"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(3, 'True')}
                        >
                            True
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(3, 'False')}
                        >
                            False
                        </Button>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>5.</b> Alex has a TV in the living room.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                        <Button
                            variant="contained"
                            color="success"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(4, 'True')}
                        >
                            True
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(4, 'False')}
                        >
                            False
                        </Button>
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>6. </b> Alex has a piano in the living room.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                        <Button
                            variant="contained"
                            color="success"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(5, 'True')}
                        >
                            True
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ fontSize: '14px', fontWeight: '500' }}
                            onClick={() => handleAnswerChange(5, 'False')}
                        >
                            False
                        </Button>
                    </Box>




                </Box>
                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>7. </b> Lisa's bathroom does not have a shower.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                        <Button
                            variant="contained"
                            color="success"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(5, 'True')}
                        >
                            True
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ fontSize: '14px', fontWeight: '500' }}
                            onClick={() => handleAnswerChange(5, 'False')}
                        >
                            False
                        </Button>
                    </Box>




                </Box>
                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>8. </b> There is a mirror above the sink in Lisa's bathroom.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                        <Button
                            variant="contained"
                            color="success"
                            sx={{ fontSize: '14px', fontWeight: '400' }}
                            onClick={() => handleAnswerChange(5, 'True')}
                        >
                            True
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            sx={{ fontSize: '14px', fontWeight: '500' }}
                            onClick={() => handleAnswerChange(5, 'False')}
                        >
                            False
                        </Button>
                    </Box>




                </Box>
            </Box>

        </Box>
    );
}
