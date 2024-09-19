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
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p3-e4-a'
const exerciseNum = '4-a'
const exerciseTitle = '4.a. - Grammar Focus:'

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
				{/* <ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'4.- Grammar Focus:'}
				/> */}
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

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })
	
	return (
		<Stack
			direction='column'
			sx={ModalStyle.stackContainerScroll}
		>
			<ParagraphModal>
				Write sentences expressing likes or dislikes:
			</ParagraphModal>

			<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			/>

			<Stack
				sx={{
					marginTop: '1rem',
					gap: '1rem',
				}}
			>
				{Object.keys(questions).map((key) => (
					<ParagraphModal key={key}>
						<span style={ModalStyle.textBold}>{key}. </span>
						{questions[key].split('.')[0]}

						<TextField
							id={`standard-basic-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem' }}
							onChange={(event) => changeAnswers(key, event.target.value)}
						/>

						<span style={ModalStyle.textBold}>
							{questions[key].split('.')[1]}
						</span>
						{questions[key].split('.')[2]}
					</ParagraphModal>
				))}
			</Stack>
		</Stack>
	)
}
