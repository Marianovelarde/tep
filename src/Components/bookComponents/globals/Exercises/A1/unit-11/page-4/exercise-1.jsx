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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'5. Vocabulary Focus:'} />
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
            <Typography>
            Complete the sentences using the correct adverb of degree from the table above.
			</Typography>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
				<Box sx={{display: 'flex', alignItems: 'center', gap: '1rem' }}>
					<Typography sx={{ fontSize: '15px', fontWeight: 420,lineHeight:'1.25rem',height:'2.5rem' }}>
						<b>1.</b>The book was _______ long, so I couldn't finish it in one day.
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
					<Typography sx={{ fontSize: '15px', fontWeight: 420,lineHeight:'1.25rem',height:'2.5rem' }}>
						<b>2.</b> This coffee is _______ strong for my taste.
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
					<Typography sx={{ fontSize: '15px', fontWeight: 420,lineHeight:'1.25rem',height:'2.5rem' }}>
						<b>3.</b> They were _______ pleased with the results of the test.
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
					<Typography sx={{ fontSize: '15px', fontWeight: 420,lineHeight:'1.25rem',height:'2.5rem'}}>
						<b>4.</b>The room is _______ small for such a large meeting.
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
					<Typography sx={{ fontSize: '15px', fontWeight: 420,lineHeight:'1.25rem',height:'2.5rem' }}>
						<b>5.</b> She speaks English _______ well for a beginner.
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
					<Typography sx={{ fontSize: '15x', fontWeight: 420,lineHeight:'1.25rem',height:'2.5rem'}}>
						<b>6.</b> It was _______ cold outside, so they decided to stay in.
					</Typography>
				</Box>
			</Box>
		</Box>
	)
}