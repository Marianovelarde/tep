import { useState } from 'react'

//Material Ui
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'


//Component
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { Button } from '@mui/material'

//Utils
import { Colors } from '@/utils/Colors'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u9-p2-e1'
const exerciseNum = 1
const exerciseTitle = '4.- Activity 1: True or false'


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
		<Stack
			direction='column'
			sx={{
				gap: '2rem',
				paddingTop: '2rem',
				paddingBottom: {
					xs: 0,
					sm: '4rem',
				},
				paddingX: '1rem',
				width: '90%',
				margin: 'auto',
				maxHeight: '65vh',
				overflowY: 'scroll',
				scrollbarWidth: 'thin',
			}}
		>
			<ParagraphModal>
				Decide if the following statements are true or false based on the
				reading.
			</ParagraphModal>

			<Stack
				sx={{
					marginTop: '2rem',
					gap: '1.5rem',
				}}
			>
				{Object.keys(questions).map((key) => (
					<Grid container key={key} alignItems={'center'}>
						<Grid item md={8}>
							<ParagraphModal>
								<span style={{ fontWeight: 'bold' }}>{key}.</span>{' '}
								{questions[key]}
							</ParagraphModal>
						</Grid>
						<Grid item md={4}>
							<Stack
								direction='row'
								sx={{
									height: '2rem',
									gap: '1rem',
								}}
								justifyContent={'center'}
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
						</Grid>
					</Grid>
				))}
			</Stack>
		</Stack>
	)
}
