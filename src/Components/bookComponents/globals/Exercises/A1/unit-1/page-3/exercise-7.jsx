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

<<<<<<< HEAD
	const actualAnswer = {
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null,
		7: null,
	}
	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}				
	}

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingY: '2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem', lineHeight: '1.25rem' }}>
				Fill in the Blanks with 'am', 'is', or 'are'
			</Typography>
			<Box style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '3rem' }}>
				<Box style={{ display: 'flex', alignItems: 'end', gap: '0.25rem' }}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>I</Typography>
					<input onChange={(e) => { changeAnswer(1, e.target.value) }} maxLength='3' style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from Italy.</Typography>
				</Box>
				<Box style={{ display: 'flex', alignItems: 'end', gap: '0.25rem' }}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>He</Typography>
					<input onChange={(e) => { changeAnswer(2, e.target.value) }} maxLength='3' style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from China.</Typography>
				</Box>
				<Box style={{ display: 'flex', alignItems: 'end', gap: '0.25rem' }}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>They</Typography>
					<input onChange={(e) => { changeAnswer(3, e.target.value) }} maxLength='3' style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from Germany.</Typography>
				</Box>
				<Box style={{ display: 'flex', alignItems: 'end', gap: '0.25rem' }}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>We</Typography>
					<input onChange={(e) => { changeAnswer(4, e.target.value) }} maxLength='3' style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>students at the university.</Typography>
				</Box>
				<Box style={{ display: 'flex', alignItems: 'end', gap: '0.25rem' }}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>She</Typography>
					<input onChange={(e) => { changeAnswer(5, e.target.value) }} maxLength='3' style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>a teacher.</Typography>
				</Box>
				<Box style={{ display: 'flex', alignItems: 'end', gap: '0.25rem' }}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>The books</Typography>
					<input onChange={(e) => { changeAnswer(6, e.target.value) }} maxLength='3' style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>on the table.</Typography>
				</Box>
				<Box style={{ display: 'flex', alignItems: 'end', gap: '0.25rem' }}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>You</Typography>
					<input onChange={(e) => { changeAnswer(7, e.target.value) }} maxLength='3' style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>Mexican.</Typography>
				</Box>
			</Box>

=======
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
	
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
		</Box>
	)
}