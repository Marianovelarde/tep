import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import {
	MenuItem,
	ListItemIcon,
	ListItemText,
	Button,
	Stack,
	ToggleButtonGroup,
	ToggleButton,
	ButtonGroup,
} from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { Colors } from '@/utils/Colors'
import { ModalStyle } from '../../../unit3-ModalStyle'
import useCheckbox from '../../../useCheckbox'
import { BorderBottom } from '@mui/icons-material'
import useButtonMultiOption from '../../../useButtonMultiOption'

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
					exerciseTitle={'7. Listening Exercise: Identify Food Items'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const questions = [
		[
			'1.',
			'Apples: "I',
			['always', 'usually', 'sometimes'],
			'eat an apple a day because they are healthy and delicious."',
		],
		[
			'2.',
			'Lasagna: "We',
			['often', 'sometimes', 'rarely'],
			'have lasagna for dinner, mostly on special family gatherings."',
		],
		[
			'3.',
			'Orange Juice: "She',
			['never', 'rarely', 'usually'],
			'drinks orange juice in the morning, preferring water or tea instead."',
		],
		[
			'4.',
			'Spinach: "He',
			['always', 'often', 'occasionally'],
			'adds spinach to his smoothies for extra nutrients."',
		],
		[
			'5.',
			'Chocolate Cake: "They',
			['always', 'sometimes', 'rarely'],
			'indulge in chocolate cake, only on very special occasions."',
		],
	]

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
	}

	const [answers, changeAnswers] = useButtonMultiOption(answersList)
	/* const handleClick = (index, newValue) => {
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[index]: newValue,
		}))
	} */

	

	
	

	// control
	useEffect(() => {
		console.log("useEffect", answers)
	}, [answers])

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Listen to an audio description of someone's fridge and list the food
				items mentioned.
			</ParagraphModal>

			{questions.map((question, index) => (
				<>
					<ParagraphModal>
						<span style={ModalStyle.textBold}>{question[0]} </span>
						{question[1]}

						<ButtonGroup variant='text' color='button' disableElevation>
							<Button
								onClick={() => changeAnswers(index + 1, question[2][0])}
								sx={{
									backgroundColor:
										answers[index] == question[2][0]
											? 'transparent'
											: Colors.bookA2Square.cyan,
								}}
							>
								<ParagraphModal margin='0.15rem' bold={true}>
									{question[2][0]}
								</ParagraphModal>
							</Button>
							<Button
								onClick={() => changeAnswers(index + 1, question[2][1])}
								sx={{
									backgroundColor:
										answers[index] == question[2][1]
											? 'transparent'
											: Colors.bookA2Square.cyan,
								}}
							>
								<ParagraphModal margin='0.15rem' bold={true}>
									{question[2][1]}
								</ParagraphModal>
							</Button>
							<Button
								onClick={() => changeAnswers(index + 1, question[2][2])}
								sx={{
									backgroundColor:
										answers[index] == question[2][2]
											? 'transparent'
											: Colors.bookA2Square.cyan,
								}}
							>
								<ParagraphModal margin='0.15rem' bold={true}>
									{question[2][2]}
								</ParagraphModal>
							</Button>
						</ButtonGroup>

						{question[3]}
					</ParagraphModal>
				</>
			))}
		</Stack>
	)
}
