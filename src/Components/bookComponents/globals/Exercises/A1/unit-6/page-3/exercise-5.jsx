import { useState } from 'react'
import { Stack, TextField, Typography, useMediaQuery } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { ModalStyle } from '../../../ModalStyle'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import doctor from '/modals/unit-6/job-doctor.png'

const formId = 'a1-u6-p3-e5'
const exerciseNum = 5
const exerciseTitle = '6.- Reading Activity: Job Description'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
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

const Content = () => {
	const questions = {
		1: "What is Dr. Lee's job?",
		2: 'Where does Dr. Lee work?',
		3: 'What time does Dr. Lee wake up every morning?',
		4: 'What does Dr. Lee do after having breakfast?',
		5: 'What does Dr. Lee like about her job?',
		6: 'How does Dr. Lee spend her evening?',
		7: 'What time does Dr. Lee go to bed?',
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })

	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<>
			<Stack
				overflowY='auto'
				sx={{
					...ModalStyle.stackContainer,
					height: isSmallScreen ? '60vh' : '75vh',
					overflow: 'auto', 
					maxHeight: '90vh', 
					padding: '1rem', 
				}}
			>
				<ParagraphModal sx={{ height: 'auto' }}>
					Read about a day in the life of a doctor and answer the questions:
				</ParagraphModal>

				<Stack sx={ModalStyle.stackColumn}>
					<img
						src={doctor}
						alt='Dr. Lee'
						style={{
							height: isSmallScreen ? '6rem' : '8.5rem',
							marginTop: '1rem',
						}}
					/>
					<Typography
						sx={{
							textAlign: 'center',
							fontSize: isSmallScreen ? '0.60rem' : '0.85rem',
						}}
					>
						Dr. Lee is a doctor. She works in a hospital. Every morning, Dr. Lee
						wakes up at 6 AM. She eats breakfast and drinks coffee. Then, she
						goes to the hospital. She sees many patients every day. She helps
						them feel better. Dr. Lee works hard. She loves her job because she
						likes to help people. In the evening, Dr. Lee goes home. She has
						dinner with her family. Then, she reads a book or watches TV. Dr.
						Lee goes to bed at 10 PM. She needs to rest for the next day.
					</Typography>
				</Stack>

				<FormPostToDB
					formId={formId}
					objectAnswers={answers}
					exerciseNum={exerciseNum}
				>
					<Stack
						sx={{
							marginTop: '1rem',
							gap: isSmallScreen ? '1rem' : 'auto',
						}}
					>
						{Object.keys(questions).map((key) => (
							<Stack
								key={key}
								direction='column'
								alignItems='flex-start'
								justifyContent='flex-start'
								spacing={isSmallScreen ? 0.5 : 1}
								sx={{ marginBottom: isSmallScreen ? '0.5rem' : '1rem' }}
							>
								<ParagraphModal
									sx={{
										flexGrow: 1,
										marginBottom: isSmallScreen ? '0.25rem' : 0,
										fontSize: isSmallScreen ? '0.8rem' : '1rem',
									}}
								>
									<span>
										{' '}
										<strong>{key}.&nbsp;</strong>
									</span>
									{questions[key]}
								</ParagraphModal>

								<TextField
									variant='standard'
									value={answers[key]}
									onChange={(event) => changeAnswers(key, event.target.value)}
									sx={{
										width: '80%',
										padding: '2px 4px',
										fontSize: '0.75rem',
									}}
								/>
							</Stack>
						))}
					</Stack>
				</FormPostToDB>
			</Stack>
		</>
	)
}
