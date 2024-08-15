import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'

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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'4. Reading'} />
			</Modal>
		</>
	)
}

export function Content() {

	const [answer, setAnswer] = useState([])

	const changeAnswer = (index,ans) =>{
		const arrayAnswers=[...answer]
		arrayAnswers[index]=ans
		setAnswer(arrayAnswers)
	}
	return (
		<Box sx={{display:'flex',flexDirection:'column',paddingLeft:'2rem',gap:'2rem',paddingTop:'1rem',paddingBottom:'2rem'}}>
			<Box sx={{ display: 'flex', rowGap: '4rem', columnGap: '5rem' }}>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
							Where did Maria go when she was 18?
						</Typography>
					</Box>
					<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[0] || ''} type="text" disabled />
					<Box sx={{ display: 'flex', gap: '1rem' }}>
						<Button variant='text' onClick={() => { changeAnswer(0,'Thailand') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Thailand
						</Button>
						<Button variant='text' onClick={() => { changeAnswer(0,'Barcelona')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Barcelona
						</Button>
						<Button variant='text' onClick={() => { changeAnswer(0,'A small village')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							A small village
						</Button>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
						What did Maria do in 2012?
						</Typography>
					</Box>
					<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[1] || ''} type="text" disabled />
					<Box sx={{ display: 'flex', gap: '1rem' }}>
						<Button variant='text' onClick={() => { changeAnswer(1,'Started working as a teacher') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Started working as a teacher
						</Button>
						<Button variant='text' onClick={() => { changeAnswer(1,'Graduated from the University')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Graduated from the University
						</Button>
						<Button variant='text' onClick={() => { changeAnswer(1,'Traveled to Thailand')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Traveled to Thailand						
						</Button>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}