import * as React from 'react'
import Box from '@mui/material/Box'
import { Typography, Button, Stack } from '@mui/material'
import img1 from '@/assets/modalMedia/A1/unit-2/img1.webp'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { Colors } from '@/utils/Colors'

const formId = 'a1-u2-p6-e12'
const exerciseNum = 12
const exerciseTitle = '12.-Describing a photo: saying where things are'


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
		1: 'the colorful coffee table is in front of the sofa.',
		2: 'The large bookshelf is next to the fireplace.',
		3: 'the multicolored rug is under the cofffee table.',
		4: 'the vibrant sofa is across from the fireplace.',
		5: 'the fireplace is to the left of the bookshelf.',
		6: 'the room is illuminated by sunlight coming from behind the sofa.'
	}
	const [answer, setAnswer] = useState({
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null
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
				Read the paragraph about meals of the day and then decide if the
				following statements are true or false:
			</ParagraphModal>

			<Box
				component='img'
				src={img1}
				alt='img1'
				sx={{width:'80%', ml:'10%'}}
			/>
			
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