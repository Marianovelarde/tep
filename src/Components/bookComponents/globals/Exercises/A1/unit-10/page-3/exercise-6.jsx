import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, TextField } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import bedroomImg from '@/assets/modalMedia/A1/unit-10/exercise6-unit-10-1.png'
import livingRoomImg from '@/assets/modalMedia/A1/unit-10/exercise6-unit-10-2.png'
import bathroomImg from '@/assets/modalMedia/A1/unit-10/exercise6-unit-10-3.png'
import kitchenImg from '@/assets/modalMedia/A1/unit-10/exercise6-unit-10-4.png'

import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-10/Unit_10_track_22.mp3'

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90vw',
    maxWidth: '700px',
    height: 'auto',
    bgcolor: '#fff',
    boxShadow: 24,
    padding: '20px',
    borderRadius: '10px',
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
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                alignItems: 'center',
            }}
        >
            <Typography
                sx={{
                    fontSize: '16px',
                    fontWeight: '400',
                    textAlign: 'left',
                    width: '90%',
                    marginTop:'2rem'
                }}
            >
                Match the descriptions with the correct picture
            </Typography>

            <Box sx={{ width: '75%', textAlign: 'center', marginBottom: '1rem' }}>
                <AudioPlayer archive={audio} />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-around', width: '75%' }}>
                <img src={bedroomImg} alt="Bedroom" style={{ width: '150px' }} />
                <img src={livingRoomImg} alt="Living Room" style={{ width: '150px' }} />
                <img src={bathroomImg} alt="Bathroom" style={{ width: '150px' }} />
                <img src={kitchenImg} alt="Kitchen" style={{ width: '150px' }} />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-around', width: '75%' }}>
                <TextField variant="outlined" size="small" sx={{ width: '100px' }} />
                <TextField variant="outlined" size="small" sx={{ width: '100px' }} />
                <TextField variant="outlined" size="small" sx={{ width: '100px' }} />
                <TextField variant="outlined" size="small" sx={{ width: '100px' }} />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-around', width: '75%', marginTop:'3rem', marginBottom:'6rem'}}>
                <Typography variant="body1">1. Kitchen</Typography>
                <Typography variant="body1">2. Bedroom</Typography>
                <Typography variant="body1">3. Living Room</Typography>
                <Typography variant="body1">4. Bathroom</Typography>
            </Box>
        </Box>
    )
}
