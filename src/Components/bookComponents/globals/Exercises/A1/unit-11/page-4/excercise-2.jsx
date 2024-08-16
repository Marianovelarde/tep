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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'6. Grammar Focus:'} />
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
<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
			Rearrange the words to form correct sentences using 'can' or 'can't'.
			</Typography>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
				<Box sx={{ display:'flex', gap:'15rem' }}>
					<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
						1. speak/can/I/English
					</Typography>
					<Box>
						<input style={{ border:'none', borderBottom:'2px solid', width:'1000px', padding:'0',margin: '0',maxWidth: '8.375rem', display: 'flex', textAlign: 'center' }} value={ answer[0] || ''} type="text" disabled />
					</Box>
				</Box>

					<Box sx={{ display:'flex', gap:'12.2rem' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
							2. we/the/can't/park/in/play
						</Typography>
						<Box>
						<input style={{ border:'none', borderBottom:'2px solid', width:'1000px', padding:'0',margin: '0',maxWidth: '8.375rem', display: 'flex', textAlign: 'center' }} value={ answer[0] || ''} type="text" disabled />
						</Box>
					</Box>
					<Box sx={{ display:'flex', gap:'15.3rem' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
							3. can/drive/she/a/car
						</Typography>
						<Box>
						<input style={{ border:'none', borderBottom:'2px solid', width:'1000px', padding:'0',margin: '0',maxWidth: '8.375rem', display: 'flex', textAlign: 'center' }} value={ answer[0] || ''} type="text" disabled />
						</Box>
					</Box>
					<Box sx={{ display:'flex', gap:'14.3rem' }}>
					<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
						4. can't/I/early/up/wake
					</Typography>
					<Box>
						<input style={{ border:'none', borderBottom:'2px solid', width:'1000px', padding:'0',margin: '0',maxWidth: '8.375rem', display: 'flex', textAlign: 'center' }} value={ answer[0] || ''} type="text" disabled />
					</Box>
				</Box>
				<Box sx={{ display:'flex', gap:'11.2rem' }}>
					<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
						5. you/can/tonight/come/over
					</Typography>
					<Box>
						<input style={{ border:'none', borderBottom:'2px solid', width:'1000px', padding:'0',margin: '0',maxWidth: '8.375rem', display: 'flex', textAlign: 'center' }} value={ answer[0] || ''} type="text" disabled />
					</Box>
				</Box>
				<Box sx={{ display:'flex', gap:'10.9rem' }}>
					<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
						6. they/in/can't/the/library/talk
					</Typography>
					<Box>
						<input style={{ border:'none', borderBottom:'2px solid', width:'1000px', padding:'0',margin: '0',maxWidth: '8.375rem', display: 'flex', textAlign: 'center' }} value={ answer[0] || ''} type="text" disabled />
					</Box>
				</Box>
			</Box>
		</Box>
	)
}