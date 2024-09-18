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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'4.- Replace the Nouns with the Correct Personal Pronouns:'} />
			</Modal>
		</>
	)
}

export function Content() {

	const actualAnswer = {
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null,
	}
	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}		
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingLeft: '3rem',paddingY:'2rem' }}>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{fontWeight: 700, lineHeight: '1rem' }}>1. (John)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(1,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>is from Canada</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  lineHeight: '1rem' }}><b>2.</b> I see <b>(Mary and John)</b></Typography>
				<input maxLength='12' onChange={e=>changeAnswer(2,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>at the park</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  fontWeight: 700, lineHeight: '1rem' }}>3. (Lisa)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(3,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>has a book</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  fontWeight: 700, lineHeight: '1rem' }}>4. (The Dog)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(4,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>is big</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  fontWeight: 700, lineHeight: '1rem' }}>5. (My parents)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(5,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>are nice</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  fontWeight: 700, lineHeight: '1rem' }}>6. (Tom and I)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(6,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>are friends</Typography>
			</Box>
		</Box>
	)
}