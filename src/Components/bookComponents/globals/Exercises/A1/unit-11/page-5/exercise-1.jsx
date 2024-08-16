import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'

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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'7. Listening:'} />
			</Modal>
		</>
	)
}

export function Content() {

	return (
		<Box sx={{display:'flex',flexDirection:'column',paddingLeft:'2rem',gap:'2rem',paddingTop:'1rem',paddingBottom:'2rem'}}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
				Listening to Descriptions of occupations
			</Typography>
			<Box sx={{ display:'flex' , flexDirection:'column', alignItems:'center' }}>
				<Box sx={{display:'flex',flexDirection:"column",alignItems:'center',gap:'1.5rem'}}>
					<img style={{width:'17.125rem',height:'10.875rem'}} src="" alt="" />
					<audio style={{width:'35.75rem'}} controls src='https://drive.google.com/file/d/17HDoSZ3EzvIDZg8cq3nbd0SxNPJkqiIe/view'></audio>
				</Box>
				<Box sx={{ display:'flex', flexDirection:'column', gap: '2rem' }}>
					<Box sx={{ display:'flex', gap:'5rem'}}>
						<Box sx={{ display:'flex', flexDirection:'column' }}>
							<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
								<b>1.What is this person's job?</b>
							</Typography>
							<Box sx={{ gap:'1rem', display: 'flex', flexDirection:'column', paddingTop:'10px'  }}>
								<p>A)Doctor</p>
								<p>B)Teacher</p>
								<p>C)Chef</p>
							</Box>
						</Box>
						<Box sx={{  display:'flex', flexDirection:'column' }}>
						<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
							<b>3.What is this person's job?</b>
						</Typography>
							<Box sx={{ gap:'1rem', display: 'flex', flexDirection:'column', paddingTop:'10px' }}>
								<p>A)Waiter</p>
								<p>B)Chef</p>
								<p>C)Farmer</p>
							</Box>
						</Box>
					</Box>
					<Box>
						<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
							<b>2.What is this person's job?</b>
						</Typography>
						<Box sx={{ gap:'1rem', display: 'flex', flexDirection:'column', paddingTop:'10px' }}>
							<p>A)Waiter</p>
							<p>B)Chef</p>
							<p>C)Farmer</p>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}