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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'3. Grammar Exercise:'} />
			</Modal>
		</>
	)
}

export function Content() {

	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem',paddingY:'2rem'}}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
				Formal vs. Informal Address
			</Typography>
			<Box sx={{ display: 'flex',flexDirection:'column',height:'12.5rem',justifyContent:'space-between',paddingLeft:'2rem',alignItems:'start' }}>
				<Box sx={{ display: 'flex', justifyContent: 'space-between',gap:'2rem' }}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}><b>1.</b> "Hi there! How are you doing?"</Typography>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Typography>(</Typography>
						<Button variant='text' onClick={() => { changeAnswer(0, 'Informal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[0]=='Informal' ? 'blue': 'black' }}>
							Informal
						</Button>
						<Typography>/</Typography>
						<Button variant='text' onClick={() => { changeAnswer(0, 'Formal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[0]=='Formal' ? 'blue' : 'black' }}>
							Formal
						</Button>
						<Typography>)</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', justifyContent: 'space-between',gap:'2rem' }}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}><b>2.</b> "Good evening, Professor Smith. May I enter?"</Typography>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Typography>(</Typography>
						<Button variant='text' onClick={() => { changeAnswer(1, 'Informal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[1]=='Informal' ? 'blue': 'black', height: '1.25rem' }}>
							Informal
						</Button>
						<Typography>/</Typography>
						<Button variant='text' onClick={() => { changeAnswer(1, 'Formal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[1]=='Formal' ? 'blue': 'black', height: '1.25rem' }}>
							Formal
						</Button>
						<Typography>)</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', justifyContent: 'space-between',gap:'2rem' }}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}><b>3.</b>  "Sup? Anything fun happening tonight?"</Typography>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Typography>(</Typography>
						<Button variant='text' onClick={() => { changeAnswer(2, 'Informal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[2]=='Informal' ? 'blue': 'black', height: '1.25rem' }}>
							Informal
						</Button>
						<Typography>/</Typography>
						<Button variant='text' onClick={() => { changeAnswer(2, 'Formal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[2]=='Formal' ? 'blue': 'black', height: '1.25rem' }}>
							Formal
						</Button>
						<Typography>)</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', justifyContent: 'space-between',gap:'2rem' }}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}><b>4.</b> "Hey, buddy! Long time no see!"</Typography>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Typography>(</Typography>
						<Button variant='text' onClick={() => { changeAnswer(3, 'Informal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[3]=='Informal' ? 'blue': 'black', height: '1.25rem' }}>
							Informal
						</Button>
						<Typography>/</Typography>
						<Button variant='text' onClick={() => { changeAnswer(3, 'Formal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[3]=='Formal' ? 'blue': 'black', height: '1.25rem' }}>
							Formal
						</Button>
						<Typography>)</Typography>
					</Box>
				</Box>
			</Box>                      


		</Box>
	)
}