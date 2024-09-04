import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
const style = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 400,
	height: 400,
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'1.- Greetings and Introductions'} />
			</Modal>
		</>
	)
}

export function Content() {


	return (
<<<<<<< HEAD
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem',alignItems:'center', paddingY:'2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '4rem',lineHeight:'1.25rem',width:'100%' }}>
=======
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem',alignItems:'center', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem', width: '100%' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
			• Listen and repeat these greetings with the correct intonation: <b>"Good morning!", "How are <br/> you?"</b>
			</Typography>

			<audio controls style={{width:'35.75rem'}} src=""></audio>                    


		</Box>
	)
}