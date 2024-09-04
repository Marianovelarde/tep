import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
import img from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-2/1.png'
import track from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-2/track.mp3'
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'2. Speaking: conversation'} />
			</Modal>
		</>
	)
}

export function Content() {


	return (
		<Box sx={{ display: 'flex', flexDirection: "column", alignItems: 'center', gap: '1.5rem',paddingY:'2rem' }}>
			<img style={{ width: '17.125rem', height: '14.75rem' }} src={img} alt="" />
			<audio style={{ width: '35.75rem' }} controls src={track}></audio>
		</Box>
	)
}