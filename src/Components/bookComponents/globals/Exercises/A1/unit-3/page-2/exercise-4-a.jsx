import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import {
	MenuItem,
	ListItemIcon,
	ListItemText,
	Stack,
	TextField,
} from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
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
					exerciseTitle={'1.- Vocabulary exercise: match food with quantities'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const questions = {
		1: "I.(like/don't like). spicy food.",
		2: "You.(like/don't like). watching movies.",
		3: "We.(like/don't like). playing soccer.",
		4: "They.(like/don't like). studying at night",
	}

	const [answers, setAnswers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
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
					sm: '2rem',
				},
				width: '80%',
				margin: 'auto',
			}}
		>
			<ParagraphModal>
				Write sentences expressing likes or dislikes:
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

						<span style={{ fontWeight: 'bold' }}>
							{questions[key].split('.')[1]}
						</span>
						{questions[key].split('.')[2]}
					</ParagraphModal>
				))}
			</Stack>
		</Stack>
	)
}
