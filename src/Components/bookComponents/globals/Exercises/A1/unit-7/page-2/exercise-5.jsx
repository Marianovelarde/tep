import * as React from 'react'
import Box from '@mui/material/Box'
import {  Typography,TextField } from '@mui/material'
// import img1 from '../../../../../../../assets/modalImages/unit1_exercise2_1.png'
import { useState } from 'react'
import SpeakUp from '@/assets/modalMedia/A1/unit-7/page-2/VocabularyFocus.svg'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u7-p2-e5'
const exerciseNum = 5
const exerciseTitle ='5.- Vocabulary Focus'
export default function BasicModal({ exercise }) {
	
	const [open, setOpen] = React.useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<ModalContainer
		open={open}
		handleClick={handleClick}
		handleClose={handleClose}
		exercise={exercise}
		exerciseTitle={exerciseTitle}
		Content={Content}
		formId={formId}
		exerciseNum={exerciseNum}
	/>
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