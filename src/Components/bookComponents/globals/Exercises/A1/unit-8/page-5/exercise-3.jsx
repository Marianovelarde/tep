import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button, Stack, TextField } from '@mui/material'
// import img1 from '../../../../../../../assets/modalImages/unit1_exercise2_1.png'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import ejercicio3 from '@/assets/modalMedia/A1/unit-8/exercise3-unit-8.png'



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
    // ESTO ES UN EJEMPLO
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
                <ModalExercises close={handleClose} Content={Content} exerciseTitle={'1.-ACTIVITY: COMPLETE THE SENTENCES WITH THE SIMPLE PAST TENSE OF THE VERBS IN BRACKETS'} />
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
                justifyContent: 'space-between',
                paddingTop: '2rem',
                paddingBottom:'2rem',
                maxWidth: '90vw', // Ajusta el ancho máximo al 90% del viewport
                maxHeight: '60vh', // Ajusta la altura máxima al 80% del viewport
                overflowY: 'auto', // Permite el scroll si el contenido es mayor al tamaño del modal
            }}
        >
            <Typography sx={{ mb: 1, fontSize: "13px", display: 'flex', justifyContent: 'center' }}>
                Instructions: Fill in the blanks with the simple past tense form of the two verbs in brackets for each sentence.
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                <Box sx={{ width: '45%', textAlign: 'left', justifyContent: 'center', display: 'flex', flexDirection: 'column' }}>
                    {/* Oración 1 */}
                    <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                        <br /><b>1.</b> It was 7:30 am, and I{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(eat)</b> breakfast. I usually{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(eat)</b> it at 7:00, but I{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(be)</b> late today.
                    </Typography>

                    <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                        <br /><b>2.</b> Cathy{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(enjoy)</b> her family parties, so she{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(enjoy)</b> her grandmother's birthday meal last afternoon and{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(eat)</b> too much cake.
                    </Typography>

                    <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                        <br /><b>3.</b> Usually, Harry{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(live)</b> only with his parents, but last summer his cousin{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(live)</b> with them because she{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(find)</b> a summer job in their town.
                    </Typography>

                    <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                        <br /><b>4.</b> Ali and his friends{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(play)</b> football in the park yesterday morning. They{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(play)</b> there and{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(have)</b> a great time three or four times a week.
                    </Typography>

                    <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                        <br /><b>5.</b> Gregorio{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(be)</b> a taxi driver. But last week he{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(be)</b> across France because he{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(take)</b> a holiday.
                    </Typography>

                    <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                        <br /><b>6.</b> In the summer it{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(rain)</b> a lot in my country, and it{' '}
                        <TextField
                            variant="standard"
                            size="small"
                            sx={{ width: '80px', mx: 1, fontWeight: 400 }}
                        />
                        <b>(be)</b> very hot.
                    </Typography>
                </Box>




                <Box sx={{ justifyContent: 'center', alignItems: 'center', width: '20%' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Box
                            sx={{ width: '100%', height: 'auto', marginBottom: '0.5rem' }}
                            component="img"
                            src={ejercicio3}
                            alt=""
                        />
                    </Box>
                </Box>
            </Box>



        </Box>
    );
}
