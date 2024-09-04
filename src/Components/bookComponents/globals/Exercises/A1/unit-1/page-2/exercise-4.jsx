import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
<<<<<<< HEAD
import img from '../../../../../../../assets/modalMedia/A1/unit-1/exercise4/1.png'
import track from '../../../../../../../assets/modalMedia/A1/unit-1/exercise4/track.mp3'
=======
import img from '@/assets/modalMedia/A1/unit-1/exercise4/1.png'
import audio from '@/assets/modalMedia/A1/unit-1/exercise4/exercise4.mp3'
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'4. Introduce Yourself:'} />
			</Modal>
		</>
	)
}

export function Content() {

	return (
		<Box sx={{display:'flex',flexDirection:'column',gap:'2rem',paddingY:'2rem'}}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
				- Dialogue
			</Typography>
			
			<Box sx={{display:'flex',flexDirection:"column",alignItems:'center',gap:'1.5rem'}}>
                <img style={{width:'17.125rem',height:'10.875rem'}} src={img} alt="" />
<<<<<<< HEAD
                <audio style={{width:'35.75rem'}} controls src={track}></audio>
=======
                <audio style={{width:'35.75rem'}} controls src={audio}></audio>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
            </Box>
		</Box>
	)
}