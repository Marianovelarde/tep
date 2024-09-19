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
import { ModalStyle } from '../../../ModalStyle'
import useInput from '../../../useInput'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p4-e9'
const exerciseNum = 9
const exerciseTitle = '9.- Common Adverbs of Frequency:'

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
					exerciseTitle={'9.- Common Adverbs of Frequency:'}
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
		1: 'I_ (often) go to bed late.',
		2: 'She_ (never) skips breakfast.',
		3: 'They_ (sometimes) walk to school.',
		4: 'We_ (always) star t our meetings on time.',
	}
	const questions2 = {
		1: "(Use 'rarely')",
		2: "(Use 'usually')",
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
	}

	const answersList2 = { 5: '', 6: '' }

	const [answers, changeAnswers] = useInput({ answersList })
	const [answers2, changeAnswers2] = useInput({ answersList2 })

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Practice Exercises: Fill in the blanks with an adverb of frequency:
			</ParagraphModal>
			<FormPostToDB
			formId={formId}
			objectAnswers={{answers,answers2}}
			exerciseNum={exerciseNum}
			/>

			<Stack
				sx={{
					margin: '0 0 2rem 2rem',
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
							sx={{ margin: '0 1rem', width: '50%' }}
							onChange={(event) => changeAnswers(key, event.target.value)}
						/>

						{questions[key].split('_')[1]}
					</ParagraphModal>
				))}
			</Stack>

			<ParagraphModal>
				Create sentences using adverbs of frequency
			</ParagraphModal>

			<Stack
				sx={{
					marginTop: '0',
					marginLeft: '2rem',
					gap: '1rem',
				}}
			>
				{Object.keys(questions2).map((key) => (
					<ParagraphModal key={key}>
						<span style={ModalStyle.textBold}>{key}. </span>
						{questions2[key].split('_')[0]}

						{questions2[key].split('_')[1]}
						<TextField
							id={`standard-basic-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem', width: { xs: '100%', sm: '50%' } }}
							onChange={(event) => changeAnswers2(key, event.target.value)}
						/>
					</ParagraphModal>
				))}
			</Stack>
		</Stack>
	)
}
