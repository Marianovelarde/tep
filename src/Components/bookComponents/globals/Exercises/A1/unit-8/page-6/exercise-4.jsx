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
            <Box sx={{display: 'flex', width:'80%'}}>
                <Typography sx={{ fontSize: '14px', fontWeight: '400',  }}>
                    Read the article. Check True or False.
                </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', width: '70%', gap: '0.8rem' }}>
                <Box sx={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
                        <b>1.</b> Maria lived in a coastal town in Spain.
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
                        <b>2.</b>She won an international art competition.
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
                        <b>3.</b> Maria's friends and family did not support her art.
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
                        <b>4.</b> She studied fine arts in Madrid.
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
                        <b>5.</b> Maria works as a doctor now.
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
                        <b>6. </b> She teaches art classes to children.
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
