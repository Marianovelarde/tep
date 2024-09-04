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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'7. Writing exercise:'} />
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
		5: null
	}
	const changeAnswer = (index, ans) => {
		if (ans.length<1) {
			actualAnswer[index] = null	
		} else {
			actualAnswer[index] = ans	
		}
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', paddingLeft: '2rem', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
				Look around the classroom and write down five objects you see.
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',gap:'1.75rem',alignItems:'center'}}>
				<input onChange={e=>changeAnswer(1,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
				<input onChange={e=>changeAnswer(2,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
				<input onChange={e=>changeAnswer(3,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
				<input onChange={e=>changeAnswer(4,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
				<input onChange={e=>changeAnswer(5,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
			</Box>


		</Box>
	)
}