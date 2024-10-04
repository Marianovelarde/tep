import Box from '@mui/material/Box'
import * as React from 'react'
import { Typography, Button, useMediaQuery } from '@mui/material'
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
	const questions = [
		{ text: 'Hi there! How are you doing?', index: 1 },
		{ text: 'Good evening, Professor Smith. May i enter?', index: 2 },
		{ text: 'Sup? Anything fun happening tonight?', index: 3 },
		{ text: 'Hey, buddy! Long time no see!', index: 4 }
	]
		
	const [answer, setAnswer] = useState({});

	const changeAnswer = (index, ans) => {
		setAnswer({ ...answer, [index]: ans });
	};
	
	const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));

	return (
		<FormPostToDB
			formId={formId}
			exerciseNum={exerciseNum}
			objectAnswers={answer}
			isScrollYNeeded={true}
		>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
				<Typography sx={{ fontSize: { xs: '0.875rem', sm: '1rem' }, fontWeight: 400, paddingLeft: '2rem', lineHeight: '1.25rem' }}>
					Formal vs. Informal Address
				</Typography>
				<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingLeft: '2rem', alignItems: 'start' }}>
					{questions.map(({ text, index }) => (
						<Box
							key={index}
							sx={{
								display: 'flex',
								flexDirection: isMobile ? 'column' : 'row',
								justifyContent: 'space-between',
								alignContent: isMobile ? 'start' : 'center',
								alignItems: 'center',
								gap: '2rem',
								width: '100%',
							}}
						>
							<Typography sx={{ fontWeight: 400, fontSize: { xs: '0.875rem', sm: '1rem' }, width: isMobile ? '100%' : '24.75rem' }}>
								<b>{index}.</b> {text}
							</Typography>
							<Box sx={{ display: 'flex', alignItems: 'center' }}>
								<Typography>(</Typography>
								<Button
									variant='text'
									onClick={() => changeAnswer(index, 'Informal')}
									sx={{
										fontSize: '16px',
										fontWeight: 700,
										bgcolor: 'white',
										boxShadow: 'none',
										height: '1.25rem',
										color: answer[index] === 'Informal' ? 'blue' : 'black',
									}}
								>
									Informal
								</Button>
								<Typography>/</Typography>
								<Button
									variant='text'
									onClick={() => changeAnswer(index, 'Formal')}
									sx={{
										fontSize: '16px',
										fontWeight: 700,
										bgcolor: 'white',
										boxShadow: 'none',
										height: '1.25rem',
										color: answer[index] === 'Formal' ? 'blue' : 'black',
									}}
								>
									Formal
								</Button>
								<Typography>)</Typography>
							</Box>
						</Box>
					))}
				</Box>
			</Box>
		</FormPostToDB>
	);
}