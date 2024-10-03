import Box from '@mui/material/Box'
import * as React from 'react'
import {  Typography, Button } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import { useState } from 'react'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';


const formId = 'a1-u1-p2-e3';
const exerciseNum = 3;
const exerciseTitle = '3.- Grammar exercise';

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

	const [answer, setAnswer] = useState({})

	const changeAnswer = (index, ans) => {
		const arrayAnswers = {...answer}
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}
	return (
		<FormPostToDB
			formId={formId}
			exerciseNum={exerciseNum}
			objectAnswers={answer}
			isScrollYNeeded={false}>
			
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem',paddingY:'2rem'}}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
				Formal vs. Informal Address
			</Typography>
			<Box sx={{ display: 'flex',flexDirection:'column',height:'12.5rem',justifyContent:'space-between',paddingLeft:'2rem',alignItems:'start' }}>
				<Box sx={{ display: 'flex', justifyContent: 'space-between',gap:'2rem' }}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}><b>1.</b> "Hi there! How are you doing?"</Typography>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Typography>(</Typography>
						<Button variant='text' onClick={() => { changeAnswer(1, 'Informal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[1]=='Informal' ? 'blue': 'black' }}>
							Informal
						</Button>
						<Typography>/</Typography>
						<Button variant='text' onClick={() => { changeAnswer(1, 'Formal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[1]=='Formal' ? 'blue' : 'black' }}>
							Formal
						</Button>
						<Typography>)</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', justifyContent: 'space-between',gap:'2rem' }}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}><b>2.</b> "Good evening, Professor Smith. May I enter?"</Typography>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Typography>(</Typography>
						<Button variant='text' onClick={() => { changeAnswer(2, 'Informal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[2]=='Informal' ? 'blue': 'black', height: '1.25rem' }}>
							Informal
						</Button>
						<Typography>/</Typography>
						<Button variant='text' onClick={() => { changeAnswer(2, 'Formal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[2]=='Formal' ? 'blue': 'black', height: '1.25rem' }}>
							Formal
						</Button>
						<Typography>)</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', justifyContent: 'space-between',gap:'2rem' }}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}><b>3.</b>  "Sup? Anything fun happening tonight?"</Typography>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Typography>(</Typography>
						<Button variant='text' onClick={() => { changeAnswer(3, 'Informal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[3]=='Informal' ? 'blue': 'black', height: '1.25rem' }}>
							Informal
						</Button>
						<Typography>/</Typography>
						<Button variant='text' onClick={() => { changeAnswer(3, 'Formal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[3]=='Formal' ? 'blue': 'black', height: '1.25rem' }}>
							Formal
						</Button>
						<Typography>)</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', justifyContent: 'space-between',gap:'2rem' }}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}><b>4.</b> "Hey, buddy! Long time no see!"</Typography>
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Typography>(</Typography>
						<Button variant='text' onClick={() => { changeAnswer(4, 'Informal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[4]=='Informal' ? 'blue': 'black', height: '1.25rem' }}>
							Informal
						</Button>
						<Typography>/</Typography>
						<Button variant='text' onClick={() => { changeAnswer(4, 'Formal') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[4]=='Formal' ? 'blue': 'black', height: '1.25rem' }}>
							Formal
						</Button>
						<Typography>)</Typography>
					</Box>
				</Box>
			</Box>                      


		</Box>
		</FormPostToDB>
	)
}