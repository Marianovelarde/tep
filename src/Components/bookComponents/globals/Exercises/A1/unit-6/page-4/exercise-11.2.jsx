import { useState } from 'react'
import { Stack, TextField, Grid } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'

const formId = 'a1-u6-p4-e11.2'
const exerciseNum = '11.2'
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
		1: '(Use "usually")',
		2: '(Use "sometimes")', 
	}

	const answersList = {
		1: [],
		2: [],
	}

	const [answers, changeAnswers] = useInput({ answersList })

	return (
		<Stack spacing={2} sx={{ padding: '1rem' }}>
			<ParagraphModal>
				Make sentences using adverbs of frequency:
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Grid container spacing={2} justifyContent="center">
					{Object.keys(questions).map((key) => (
						<Grid item xs={12} sm={6} key={key}>
							<strong>{`${key}. ${questions[key]}`}</strong>
							<Stack spacing={1}>
								{[0, 1, 2].map((index) => (
									<TextField
										key={index}
										variant="standard"
										value={answers[key][index] || ''}
										onChange={(e) => {
											const newAnswers = [...(answers[key] || [])]
											newAnswers[index] = e.target.value
											changeAnswers(key, newAnswers) 
										}}
									/>
								))}
							</Stack>
						</Grid>
					))}
				</Grid>
			</FormPostToDB>
		</Stack>
	)
}
