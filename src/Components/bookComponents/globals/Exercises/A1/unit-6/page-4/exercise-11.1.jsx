import { useState } from 'react'
import { Stack, TextField, useMediaQuery } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { ModalStyle } from '../../../ModalStyle'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'

const formId = 'a1-u6-p4-e11.1'
const exerciseNum = '11.1'
const exerciseTitle = '11.- Grammar exercise: Adverbs of frequency'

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
		1: { text: 'I.(sometimes). play football after school.' },
		2: { text: 'My sister.(never). watches horror movies.' },
	}

	const answersList = {
		1: '',
		2: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<>
			<Stack>
				<ParagraphModal>
					Fill in the blanks with an adverb of frequency:
				</ParagraphModal>

				<FormPostToDB
					formId={formId}
					objectAnswers={answers}
					exerciseNum={exerciseNum}
				>
					<Stack sx={{ marginTop: '2rem', gap: '3rem' }}>
						{Object.keys(questions).map((key) => {
							const question = questions[key]
							return (
								<Stack key={key}>
									{/* Pregunta */}
									<ParagraphModal sx={{ flexGrow: 1}}>

										<span style={ModalStyle.textBold}>{key}. </span>

										{question.text.split('.')[0]}

										<TextField
											id={`standard-basic-${key}`}
											variant='standard'
											size='small'
											sx={{
												marginX: '0.5rem',
												width: isSmallScreen ? '60px' : '85px',
												'& .MuiInputBase-input': {
													padding: '2px 4px',
													fontSize: '1rem',
												},
											}}
											onChange={(event) =>
												changeAnswers(key, event.target.value)
											}
										/>
										<span style={ModalStyle.textBold}>
											{question.text.split('.')[1]}
										</span>
										{question.text.split('.')[2]}
									</ParagraphModal>
								</Stack>
							)
						})}
					</Stack>
				</FormPostToDB>
			</Stack>
		</>
	)
}
