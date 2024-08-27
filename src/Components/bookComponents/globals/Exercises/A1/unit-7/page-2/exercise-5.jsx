import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button, TextField } from '@mui/material'
// import img1 from '../../../../../../../assets/modalImages/unit1_exercise2_1.png'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import SpeakUp from '@/assets/modalMedia/A1/unit-7/page-2/VocabularyFocus.svg'
import ItemList from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ItemList'


const style = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 100,
	height: 100,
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'5. Vocabulary Focus:'} />
			</Modal>
		</>
	)
}

export function Content() {

	const [answers, setAnswers] = useState({
		'1': '',
		'2': '',
		'3': '',
		'4': '',
	});

	const handleChange = (e) => {
		setAnswers({
			...answers,
			[e.target.name]: e.target.value,
		});
	};
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', padding: '2rem', gap: '2rem' }}>
			<Typography sx={{ fontSize: ".75rem", marginBottom: '1.1rem' }}>
				Work in pairs and tell your partner:
			</Typography>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
				<Box
					component="img"
					src={SpeakUp}
					alt=""
					sx={{ width: '40%', maxWidth: '383px', maxHeight: '462px' }}
				/>
				<Box sx={{ width: '50%', marginLeft: '0rem' }}>
					<Typography sx={{ fontSize: '.75rem' }}>What do you see in the picture?</Typography>
					<TextField variant='standard' fullWidth sx={{ marginBottom: '1rem' }} name='1' value={answers['1']} onChange={handleChange} required />
					<Typography sx={{ fontSize: '.75rem' }} >Where are the people?</Typography>
					<TextField variant='standard' fullWidth sx={{ marginBottom: '1rem' }}  name='2' value={answers['2']} onChange={handleChange} required />
					<Typography sx={{ fontSize: '.75rem' }}>What are the people wearing?</Typography>
					<TextField variant='standard' fullWidth sx={{ marginBottom: '1rem' }}  name='3' value={answers['3']} onChange={handleChange} required />
					<Typography sx={{ fontSize: '.75rem' }}>What are the people doing?</Typography>
					<TextField variant='standard' fullWidth sx={{ marginBottom: '1rem' }}  name='4' value={answers['4']} onChange={handleChange} required />
				</Box>
			</Box>
		</Box>
	)
}