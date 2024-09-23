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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'7. Grammar Exercise:'} />
			</Modal>
		</>
	)
}

export function Content() {

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', paddingLeft: '2rem', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400 }}>
				Fill in the Blanks with 'am', 'is', or 'are'
			</Typography>
			<ul style={{display:'flex',flexDirection:'column',gap:'1rem',paddingLeft: '1.5rem'}}>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>I</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from Italy.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>He</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from China.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>They</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from Germany.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>We</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>students at the university.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>She</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>a teacher.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>The books</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>on the table.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>You</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>Mexican.</Typography>
				</li>
			</ul>
	
		</Box>
	)
}