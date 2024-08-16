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
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width:'350px'}}>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
							What did Alex's band win in 2008?
						</Typography>
					</Box>
					<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[0] || ''} type="text" disabled />
					<Box sx={{ display: 'flex', gap: '1rem', paddingTop:'10px' }}>
						<Button variant='text' onClick={() => { changeAnswer(0,'A trip to Thailand') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							A trip to Thailand
						</Button>
						<Button variant='text' onClick={() => { changeAnswer(0,'A music competition')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							A music competition
						</Button>
						<Button variant='text' onClick={() => { changeAnswer(0,'A chance to record an album')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							A chance to record an album
						</Button>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
						When did Alex achieve his dream?
						</Typography>
					</Box>
					<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[1] || ''} type="text" disabled />
					<Box sx={{ display: 'flex', gap: '1rem' }}>
						<Button variant='text' onClick={() => { changeAnswer(1,'In 2008') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							In 2008
						</Button>
						<Button variant='text' onClick={() => { changeAnswer(1,'In 2015')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							In 2015
						</Button>
						<Button variant='text' onClick={() => { changeAnswer(1,'When he was 15')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							When he was 15						
						</Button>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}