import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Stack, Box } from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import useInput from '../../../useInput'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio1 from '@/assets/modalMedia/A1/unit-3/audio/A1_Unit_3_Modal_10.mp3'
import ExerciseConversation from './ExerciseConversation'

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
					exerciseTitle={'10.- Listening Exercise: Mealtime Conversations'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const questions = {
		1: 'What is Tom having for lunch?',
		2: 'Does Alice have the same lunch as Tom?',
		3: 'What does Alice prefer to eat for lunch?',
	}
	const questions2 = {
		1: 'What topping does Sarah like on her pizza?',
		2: 'Does Brian like the same pizza as Sarah?',
		3: "What is Brian's favorite pizza?",
	}
	const questions3 = {
		1: 'What does John want to eat?',
		2: "Is spaghetti Emma's favorite dish?",
		3: 'What does Emma prefer to eat?',
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })
	const [answers2, changeAnswers2] = useInput({ answersList })
	const [answers3, changeAnswers3] = useInput({ answersList })

	useEffect(() => {
		console.log(answers, answers2, answers3)
	}, [answers, answers2, answers3])

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Listen to a conversation about meal preferences and note the key points.
			</ParagraphModal>

			<Box sx={{ width: '90%', margin: 'auto' }}>
				<AudioPlayer archive={audio1} />
			</Box>
			<Box sx={{ margin: 'auto' }}>
				<Stack
					sx={{
						gap: '2rem',
						flexWrap: 'wrap',
						flexDirection: {
							xs: 'column',
							sm: 'row',
						},
					}}
				>
					<ExerciseConversation nro={1} q={questions} fx={changeAnswers} />
					<ExerciseConversation nro={2} q={questions2} fx={changeAnswers2} />
					<ExerciseConversation nro={3} q={questions3} fx={changeAnswers3} />
				</Stack>
			</Box>
			{/* 
			<Stack
				sx={{
					marginTop: '1rem',
					marginLeft: '1rem',
					gap: '1rem',
				}}
			>
				{Object.keys(questions).map((key) => (
					<ParagraphModal key={key}>
						<span style={ModalStyle.textBold}>{key}. </span>
						{questions[key].split('_')[0]}

						<TextField
							id={`standard-basic-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0 1rem' }}
							onChange={(event) => changeAnswers(key, event.target.value)}
						/>

						{questions[key].split('_')[1]}
					</ParagraphModal>
				))}
			</Stack>
 */}
		</Stack>
	)
}
