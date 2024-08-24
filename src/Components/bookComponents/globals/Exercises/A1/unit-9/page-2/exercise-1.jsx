import { useState } from 'react'

//Material Ui
import MenuItem from '@mui/material/MenuItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Modal from '@mui/material/Modal'
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'

//Material Icon
import QuizIcon from '@mui/icons-material/Quiz'

//Component
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { Button } from '@mui/material'

//Utils
import { Colors } from '@/utils/Colors'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'ACTIVITY 1: TRUE 0R FALSE'}
				/>
			</Modal>
		</>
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
