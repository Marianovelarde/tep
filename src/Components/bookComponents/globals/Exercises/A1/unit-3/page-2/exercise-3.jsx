import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import {
	MenuItem,
	ListItemIcon,
	ListItemText,
	Stack,
	Button,
} from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import modalImg3 from '@/assets/modalMedia/A1/unit-3/page-2/modal_3.webp'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { Colors } from '@/utils/Colors'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p2-e3'
const exerciseNum = 3
const exerciseTitle = '3.- Reading: Meals of the day'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
		{/* igual que el anterior */}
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
					exerciseTitle={'3.- Reading: Meals of the day'}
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
		1: 'People eat breakfast in the evening.',
		2: 'Lunch is usually a smaller meal than dinner.',
		3: 'Eggs and cereal are common breakfast foo',
		4: 'Dinner is the first meal of the day.',
		5: 'People often eat sandwiches for lunch.',
		6: 'Chicken is a food that people might eat for dinner.',
		7: 'Breakfast is the biggest meal of the day.',
		8: 'Vegetables are not mentioned as a dinner food.',
		9: 'Meals do not provide energy.',
		10: 'Pasta is a food that can be eaten for dinner.',
	}
	const [answer, setAnswer] = useState({
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null,
		7: null,
		8: null,
		9: null,
		10: null,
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
			sx={ModalStyle.stackContainerScroll
			}
		>
			<ParagraphModal>
				Read the paragraph about meals of the day and then decide if the
				following statements are true or false:
			</ParagraphModal>
	
		{/* igual que el anterior */}
			<FormPostToDB
				formId={formId}
				objectAnswers={answer}
				exerciseNum={exerciseNum}
			/>
			<img
				src={modalImg3}
				alt='modalImg2'
				style={{
					width: '280px',
					margin: 'auto',
				}}
			/>

			<ParagraphModal bold={true} italic={true} margin='auto 10%'>
				Ever y day, people eat dif ferent meals. In the morning, they eat
				breakfast . Breakfast is the first meal. Many people eat eggs or cereal
				for breakfast . In the af ternoon, people eat lunch. Lunch is a small
				meal. People of ten eat sandwiches or salads for lunch. In the evening,
				people eat dinner. Dinner is a big meal. For dinner, people eat chicken,
				vegetables, or pasta. Meals are impor tant for energy
			</ParagraphModal>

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
						}}
					>
						<ParagraphModal>
							<span style={ModalStyle.textBold}>{key}.</span>{' '}
							{questions[key]}
						</ParagraphModal>
						<Stack
							direction='row'
							sx={{
								height: '2rem',
								gap: '1rem',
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
		</Stack>
	)
}
