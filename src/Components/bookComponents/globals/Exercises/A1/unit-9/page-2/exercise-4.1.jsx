import * as React from 'react'
import {Button, Stack } from '@mui/material'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { Colors } from '@/utils/Colors'


const formId = 'a1-u9-p2-e4'
const exerciseNum = '4.1'
const exerciseTitle = '4.1.- Activity 1: True or false'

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
		sx={{ overflow: 'hidden' }}
	/>
	)
}

export function Content() {
	const questions = {
		1: 'Maria experienced a warm and sunny day in Moscow.',
		2: 'David mentioned that the weather was hot and dry in Dublin.',
		3: 'Olivia enjoyed a mild and cloudy day suitable for outdoor activities.',
		4: 'Ethan witnessed both foggy and stormy weather conditions in Edinburgh.',
	}
	const [answer, setAnswer] = useState({
		1: null,
		2: null,
		3: null,
		4: null,
	})

	const changeAnswer = (questionNumber, value) => {
		setAnswer((prevAnswers) => ({
			...prevAnswers,
			[questionNumber]: value,
		}))
	}
	
	return (
		<FormPostToDB
				formId={formId}
				objectAnswers={answer}
				exerciseNum={exerciseNum}
				isScrollYNeeded={true}
				>
			<ParagraphModal>
				Decide if the following statements are true or false based on the reading.
			</ParagraphModal>
			
				<Stack
					sx={{
						marginTop: '2rem',
						gap: '1.5rem',
					}}
				>
					{Object.keys(questions).map((key) => (
						<Stack
							key={key}
							direction='row'
							sx={{
								justifyContent: 'space-between',
								alignItems: 'center',
								overflowY:'unset'
							}}

						>
							<ParagraphModal>
								<span>{key}.</span>{' '}
								{questions[key]}
							</ParagraphModal>
							<Stack

								direction='row'
								sx={{
									height: '2rem',
									gap: '1rem',
									overflowY:'unset'
								}}
							>
								<Button
									variant='contained'
									onClick={() => changeAnswer(key, true)}
									sx={{
										backgroundColor: answer[key]
											? Colors.bookA2Square.blue
											: Colors.options.true,
									}}
								>
									<ParagraphModal bold={true} white={answer[key] && true}>
										True
									</ParagraphModal>
								</Button>
								<Button
									variant='contained'
									onClick={() => changeAnswer(key, false)}
									sx={{
										backgroundColor:
											answer[key] === false
												? Colors.bookA2Square.blue
												: Colors.options.false,
									}}
								>
									<ParagraphModal
										bold={true}
										white={answer[key] === false && true}
									>
										False
									</ParagraphModal>
								</Button>
							</Stack>
						</Stack>
					))}
				</Stack>
			</FormPostToDB>
	)

}