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
			<Box sx={{ display: 'flex', flexDirection:'column',rowGap: '4rem', alignItems:'center', columnGap: '5rem' }}>
			<img alt='Maria'/>
				<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '7rem' }}>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
							<b>Where did Maria go when she was 18?</b>
						</Typography>
						<Box sx={{ display: 'flex', flexDirection:'column', alignItems:'flex-start',gap: '1rem' }}>
							<p>A) Thailand</p>
							<p>B) Barcelona</p>
							<p>C) A small village</p>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
						<b>What did Maria do in 2012?</b>
						</Typography>
						<Box sx={{ display: 'flex', flexDirection:'column', alignItems:'flex-start',gap: '1rem' }}>
							<p>A) Started working as a teacher</p>
							<p>B) Graduated from the University</p>
							<p>C) Traveled to Thailand</p>					
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}