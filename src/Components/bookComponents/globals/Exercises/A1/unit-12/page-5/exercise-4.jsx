import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
import exerciseImage from 'C:/Users/Mary Cairo/Desktop/TEP-Frontend/src/assets/modalMedia/A1/unit-12/exercise4-unit-12.png';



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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'5.- WORD POWER'} />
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
    <Box sx={{ display: 'flex', flexDirection: 'column', paddingLeft: '2rem', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
      <Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
        <b>What can you learn in Chef Anna's class?</b>
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'row', gap: '1.5rem' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Typography sx={{ fontWeight: 400, fontSize: '1rem', width: '24.75rem' }}>A) How to speak Italian</Typography>
          <Typography sx={{ fontWeight: 400, fontSize: '1rem', width: '24.75rem' }}>B) How to prepare Italian dishes</Typography>
          <Typography sx={{ fontWeight: 400, fontSize: '1rem', width: '24.75rem' }}>C) How to write Italian recipes</Typography>
        </Box>
        <Box>
          <img style={{ width: '15rem', height: '8rem' }} src={exerciseImage} alt="Exercise Image" />
        </Box>
      </Box>
    </Box>
  )
}
