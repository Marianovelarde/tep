import { useEffect, useState } from 'react'

//Material Ui
import MenuItem from '@mui/material/MenuItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Modal from '@mui/material/Modal'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'

//Material Icon
import QuizIcon from '@mui/icons-material/Quiz'

//Component
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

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
					exerciseTitle={'USE THE VOCABULARY WORDS TO COMPLETE THE SENTENCES.'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const questions = {
		1: "The forecast predicts a.  but .  day, so you might not need a jacket, but don't forget your sunglasses! ",
		2: 'Last night was.   ; we could hear the.     howling outside as we sat cozy  by the fire. ',
		3: 'During the hike, the weather turned.  , with a  .     breeze that hinted at a coming.               . ',
		4: "It's unusual for July to be this   .      , with .      skies that look more like  November.",
		5: 'The   .    morning was a relief after the.       heatwave, but it made the roads.    and tricky to navigate.',
	}

	const [answers, setAnswers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
	})

	const changeAnswers = (questionNumber, value) => {
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[questionNumber]: value,
		}))
	}

	useEffect(() => {
		console.log(answers)
	}, [answers])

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
				width: '100%',
				margin: 'auto',
				maxHeight: '65vh',
				overflowY: 'scroll',
				scrollbarWidth: 'thin',
			}}
		>
			<ParagraphModal>
				Each sentence may include more than one blank; fill each blank with a
				different weather word from the list below
			</ParagraphModal>

			<ParagraphModal>
				<span style={{ fontWeight: 'bold' }}>Vocabulary Words: </span>
				Sunny, Cloudy, Windy, Rainy, Snowy, Stormy, Foggy, Hot, Cold, Mild
			</ParagraphModal>

			<Stack
				sx={{
					marginTop: '2rem',
					gap: '1rem',
				}}
			>
				{Object.keys(questions).map((key) => (
					<ParagraphModal key={key}>
						<span style={{ fontWeight: 'bold' }}>{key}. </span>
						{questions[key].split('.')[0]}

						<TextField
							id={`standard-basic-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem' }}
							onChange={(event) => changeAnswers(key, event.target.value)}
						/>

						<span>{questions[key].split('.')[1]}</span>
						<TextField
							id={`standard-basic2-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem' }}
							onChange={(event) => changeAnswers(key, event.target.value)}
						/>

						<span>{questions[key].split('.')[2]}</span>
						{questions[key].split('.').length > 4 ? (
							<TextField
								id={`standard-basic2-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
						) : (
							'.'
						)}

						{questions[key].split('.')[3]}
					</ParagraphModal>
				))}
			</Stack>
		</Stack>
	)
}
