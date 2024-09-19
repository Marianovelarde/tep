import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import {
	MenuItem,
	ListItemIcon,
	ListItemText,
	Button,
	Stack,
} from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { Colors } from '@/utils/Colors'
import modalImg1 from '@/assets/modalMedia/A1/unit-3/page-3/modal_7.png'
import { ModalStyle } from '../../../ModalStyle'
import useCheckbox from '../../../useCheckbox'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio1 from '@/assets/modalMedia/A1/unit-3/audio/A1_Unit_3_Modal_7.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p3-e7'
const exerciseNum = '7'
const exerciseTitle = '7.- Listening Exercise: Identify Food Items'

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
					exerciseTitle={'7.- Listening Exercise: Identify Food Items'}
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
	const answersList = {
		Eggs: '',
		Mustard: '',
		'Orange Juice': '',
		'Apple Juice': '',
		Turkey: '',
		Apples: '',
		Cheddar: '',
		Oranges: '',
		Cheese: '',
		Chicken: '',
		Lasagna: '',
		Broccoli: '',
		Spinach: '',
		Pasta: '',
		Carrots: '',
		'Chocolate Cake': '',
		Ketchup: '',
	}

	const [answers, changeAnswer] = useCheckbox({ answersList })

	/* // control
	useEffect(() => {
		console.log(answers)
	}, [answers]) */

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Listen to an audio description of someone's fridge and list the food
				items mentioned.
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			/>
			<Stack
				direction='column'
				sx={{
					width: '80%',
					alignItems: 'center',
					alignSelf: 'center',
					gap: '2rem',
				}}
			>
				<AudioPlayer archive={audio1} />

				<img src={modalImg1} alt='modal' width='227px' />
				<Stack
					direction='row'
					sx={{
						flexWrap: 'wrap',
						justifyContent: 'space-between',
					}}
				>
					{
						// Buttons
						Object.keys(answers).map((item) => (
							<Button
								variant='text'
								key={item}
								onClick={() => changeAnswer(item)}
								sx={{ justifyContent: 'flex-start', width: '50%' }}
							>
								<Box
									sx={{
										...ModalStyle.checkboxImg,
										backgroundColor: answers[item]
											? Colors.bookA2Square.blue
											: 'transaprent',
									}}
								></Box>

								<ParagraphModal>{item}</ParagraphModal>
							</Button>
						))
					}
				</Stack>
			</Stack>
		</Stack>
	)
}
