import SpeakUp from '@/assets/modalMedia/A1/unit-7/page-2/VocabularyFocus.svg'
import { useState } from 'react'
import { Grid, TextField, useMediaQuery, Stack } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { ModalStyle } from '../../../ModalStyle'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'

const formId = 'a1-u7-p2-e5'
const exerciseNum = 5
const exerciseTitle = '5.- Vocabulary focus'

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
		1: 'What do you see in the picture?',
		2: 'Where are the people?',
		3: 'What are the people wearing?',
		4: 'What are the people doing?',
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })

	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Stack overflowY='auto' sx={{ ...ModalStyle.stackContainer }}>
			<ParagraphModal sx={{ height: 'auto' }}>
				Work in pairs and tell your partner:
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Grid
					container
					spacing={isSmallScreen ? 2 : 4}
					sx={{
						marginTop: '1.5rem',
						alignItems: 'flex-start',
					}}
				>
					{/* Columna para la imagen */}
					<Grid
						item
						xs={12}
						sm={5}
						sx={{ display: 'flex', justifyContent: 'center' }}
					>
						<img
							src={SpeakUp}
							alt='exercise 5'
							style={{
								width: isSmallScreen ? '90%' : '100%',
								height: isSmallScreen ? '13rem' : '20rem',
							}}
						/>
					</Grid>

					{/* Columna para las preguntas y los TextField */}
					<Grid item xs={12} sm={7}>
						<Stack spacing={isSmallScreen ? 1.5 : 2}>
							{Object.keys(questions).map((key) => (
								<Stack
									key={key}
									direction='column'
									alignItems='flex-start'
									justifyContent='flex-start'
								>
									<ParagraphModal
										sx={{
											fontSize: isSmallScreen ? '0.85rem' : '1rem',
											marginBottom: isSmallScreen ? '0.25rem' : '0.5rem',
										}}
									>
										<strong>{key}.&nbsp;</strong> {questions[key]}
									</ParagraphModal>
									<TextField
										variant='standard'
										fullWidth
										value={answers[key]}
										onChange={(event) => changeAnswers(key, event.target.value)}
										sx={{
											width: '100%',
											padding: '2px 4px',
											fontSize: '0.75rem',
										}}
									/>
								</Stack>
							))}
						</Stack>
					</Grid>
				</Grid>
			</FormPostToDB>
		</Stack>
	)
}
