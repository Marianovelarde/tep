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
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import img1 from '@/assets/modalMedia/A1/unit-3/page-3/modal_5_1.png'
import img2 from '@/assets/modalMedia/A1/unit-3/page-3/modal_5_2.png'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p3-e5'
const exerciseNum = '5'
const exerciseTitle = '5.- Writing Exercise'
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
					exerciseTitle={'5. Writing Exercise'}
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
	const questions = [1, 2, 3, 4]

	const answersList = { 1: '', 2: '', 3: '', 4: '' }

	const [answersLike, changeAnswersLike] = useInput({ answersList })
	const [answersDontLike, changeAnswersDontLike] = useInput({ answersList })
	/* 
    control

	useEffect(() => {
		console.log('Like', answersLike)
		console.log('Dont Like', answersDontLike)
	}, [answersLike, answersDontLike])
 */
	return (
		<Box sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Write a list of items you LIKE and DON’ T LIKE then share it with your
				classmates
			</ParagraphModal>

			<FormPostToDB
			formId={formId}
			objectAnswers={{answersLike,answersDontLike}}
			exerciseNum={exerciseNum}
			/>
			<Stack
				sx={{
					flexDirection: {
						xs: 'column',
						sm: 'row',
					},
					gap: '5rem',
				}}
			>
				<Stack sx={ModalStyle.stackColumn
					
				}>
					<img src={img1} alt='image' width='66px' />

					{questions.map((key) => (
						<Stack key={key} direction='row'>
							<ParagraphModal>
								<span style={ModalStyle.textBold}>{key} .</span>
							</ParagraphModal>
							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem' }}
								onChange={(event) => changeAnswersLike(key, event.target.value)}
							/>
						</Stack>
					))}
				</Stack>

				<Stack sx={{ gap: '1rem', alignItems: 'center' }}>
					<img src={img2} alt='image' width='102px' />

					{questions.map((key) => (
						<Stack key={key} direction='row'>
							<ParagraphModal>
								<span style={ModalStyle.textBold}>{key} .</span>
							</ParagraphModal>
							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem' }}
								onChange={(event) =>
									changeAnswersDontLike(key, event.target.value)
								}
							/>
						</Stack>
					))}
				</Stack>
			</Stack>
		</Box>
	)
}
