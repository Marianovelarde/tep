import Box from '@mui/material/Box'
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
import img1 from '@/assets/modalMedia/A1/unit-3/page-3/modal_4_1.webp'
import img2 from '@/assets/modalMedia/A1/unit-3/page-3/modal_4_2.webp'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p3-e4'
const exerciseNum = '4-b'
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
		1: ["1._ I don't like ice cream. (Change to like)", img1],
		2: ["2._ They like winter. (Change to don't like)", img2],
	}

	const answersList = { 1: '', 2: '' }

	const [answers, changeAnswers] = useInput({ answersList })

	return (
		<Box sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Convert these sentences to negative or affirmative:
			</ParagraphModal>

			<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			/>

			<Stack
				sx={{
					gap: '2rem',
				}}
			>
				{Object.keys(questions).map((key) => (
					<Stack key={key} direction='row' sx={{ gap: '1rem' }}>
						<Box
							sx={{
								minWidth: {
									xs: '150px',
									sm: '231px',
								},
							}}
						>
							<img src={questions[key][1]} alt='image' width='100%' />
						</Box>
						<Stack
							direction='column'
							sx={{
								justifyContent: 'center',
								gap: '1rem',
							}}
						>
							<ParagraphModal>
								<span style={{ fontWeight: 'bold' }}>
									{questions[key][0].split('_')[0]}
								</span>

								{questions[key][0].split('_')[1]}
							</ParagraphModal>
							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
						</Stack>
					</Stack>
				))}
			</Stack>
		</Box>
	)
}
