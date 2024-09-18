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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'3. Grammar Focus: it’s/it’s not'} />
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
	}
	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}		
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
				Fill in the blanks with 'it's' or 'it's not':
			</Typography>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', flexWrap: 'wrap', height: '4rem', paddingLeft: '3rem', justifyContent: 'space-between' }}>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<Typography sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: '1rem' }}>1.</Typography>
					<input maxLength='8' onChange={e=>changeAnswer(1,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',width:'8.625rem', outline: 'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
					<Typography sx={{ fontWeight: 400, fontSize: '1rem', lineHeight: '1rem' }}>a big city. It’s small</Typography>
				</Box>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<Typography sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: '1rem' }}>2.</Typography>
					<input maxLength='8' onChange={e=>changeAnswer(2,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',width:'8.625rem', outline: 'none',textAlign:'center',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
					<Typography sx={{ fontWeight: 400, fontSize: '1rem', lineHeight: '1rem' }}>a book. It’s a notebook</Typography>
				</Box>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<Typography sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: '1rem' }}>3.</Typography>
					<input maxLength='8' onChange={e=>changeAnswer(3,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',width:'8.625rem', outline: 'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
					<Typography sx={{ fontWeight: 400, fontSize: '1rem', lineHeight: '1rem' }}>a big house</Typography>
				</Box>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<Typography sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: '1rem' }}>4.</Typography>
					<input maxLength='8' onChange={e=>changeAnswer(4,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',width:'8.625rem', outline: 'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
					<Typography sx={{ fontWeight: 400, fontSize: '1rem', lineHeight: '1rem' }}>your dog</Typography>
				</Box>
			</Box>


		</Box>
	)
}