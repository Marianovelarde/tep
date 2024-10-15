import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { Colors } from '@/utils/Colors'
import { ModalStyle } from '../../../ModalStyle'
import {
	Stack,
	Button,
	TextField,
	useMediaQuery,
} from '@mui/material'

const formId = 'a1-u7-p5-e9'

const exerciseNum = 9
const exerciseTitle = '9.- Reading'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)

	const handleClose = () => setOpen(false)

	const handleClick = () => setOpen(true)

	return (
		<>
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
		</>
	)
}

export function Content() {
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	const questions = {
		1: 'Amy bought summer clothes at full price.',
		2: 'Brian originally went to the mall to buy a fitness band.',
		3: 'Clara’s sister bought a yellow backpack.',
		4: 'Brian did not buy a new charger because he bought a fitness band.',
	}

	const [answers, setAnswers] = useState({
		1: [null, ''],
		2: [null, ''],
		3: [null, ''],
		4: [null, ''],
	})

	const changeAnswerValue = (questionNumber, value) => {
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[questionNumber]: [value, prevAnswers[questionNumber][1]], // Mantener el texto
		}))
	}

	const handleTextChange = (questionNumber, event) => {
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[questionNumber]: [prevAnswers[questionNumber][0], event.target.value],
		}))
	}

	return (
		<>
			<ParagraphModal
				sx={{ textAlign: 'center', marginTop: '0.5rem', fontWeight: 'normal' }}
			>
				Read the texts again. Are the statements true (T) or false (F)? Correct
				the false statements
			</ParagraphModal>

			<Stack
				sx={{ height: isSmallScreen ? '71vh' : 'auto', overflowY: 'auto' }}
			>
				<FormPostToDB
					formId={formId}
					objectAnswers={answers}
					exerciseNum={exerciseNum}
				>
					<Stack sx={{ marginTop: '2rem', gap: '2rem', width: '100%' }}>
						{Object.keys(questions).map((key) => (
							<Stack
								key={key}
								direction='column'
								sx={{ alignItems: 'flex-start' }}
							>
								<Stack
									direction={isSmallScreen ? 'column' : 'row'}
									spacing={3}
									alignItems={isSmallScreen ? 'center' : 'flex-start'}
									justifyContent='center'
								>
									<ParagraphModal style={{ fontSize: '0.35rem' }}>
										<span style={ModalStyle.textBold}>{key}.</span>{' '}
										{questions[key]}
									</ParagraphModal>

									<Stack
										direction='row'
										sx={{
											height: '1.8rem',
											gap: '1rem',
											marginTop: '0.5rem',
										}}
									>
										<Button
											variant='contained'
											onClick={() => changeAnswerValue(key, true)}
											sx={{
												backgroundColor: answers[key][0]
													? Colors.bookA2Square.blue
													: Colors.options.true,
												padding: isSmallScreen ? '0rem' : '1rem',
											}}
										>
											<ParagraphModal bold={true} white={answers[key][0]}>
												True
											</ParagraphModal>
										</Button>
										<Button
											variant='contained'
											onClick={() => changeAnswerValue(key, false)}
											sx={{
												backgroundColor:
													answers[key][0] === false
														? Colors.bookA2Square.blue
														: Colors.options.false,
												padding: isSmallScreen ? '0rem' : '1rem',
											}}
										>
											<ParagraphModal
												bold={true}
												white={answers[key][0] === false}
											>
												False
											</ParagraphModal>
										</Button>
									</Stack>
								</Stack>

								{/* Input de texto para que el usuario corrija las respuestas falsas */}
								<TextField
									variant='standard'
									fullWidth
									value={answers[key][1]}
									onChange={(event) => handleTextChange(key, event)}
									sx={{
										marginTop: '1rem',
										width: isSmallScreen ? '90%' : '50%',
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
