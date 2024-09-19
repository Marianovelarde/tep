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
import modalImg1 from '@/assets/modalMedia/A1/unit-3/page-1/modal_1.jpg'
import { ModalStyle } from '../../../ModalStyle'
import useCheckbox from '../../../useCheckbox'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p1-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Vocabulary exercise: match food with quantities'
export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
			{/* 
			--- No es necesario ya esta incluido en ModalContainer ---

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
					open={open}
					handleClick={handleClick}
					close={handleClose}
				/>  
				</Modal> 
				*/}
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
			
		</>
	)
}

export function Content() {
	const answersList = {
		'1. Cheese': false,
		'2. Milk': false,
		'3. Apples': false,
		'4. Juice': false,
		'5. Watermelon': false,
		'6. Onion': false,
		'7. Pizza': false,
		'8. Hamburger': false,
	}

	const [answers, changeAnswer] = useCheckbox({ answersList })

	/* // control
	useEffect(() => {
		console.log(answers)
	}, [answers]) */

	return (
		<Box sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Look at the following picture. What do you see in the fridge? Check the
				correct answers:
			</ParagraphModal>


			{/*
			 --- Dentro del FormPostDB va el contenido interactivo del ejercico ---
			 */}
			<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			/>

			<Stack
				sx={{
					flexDirection: {
						xs: 'column',
						sm: 'row',
					},

					width: '100%',
					justifyContent: 'space-between',
					alignSelf: 'center',
				}}
			>
				<Box
					sx={{
						width: {
							xs: '90%',
							sm: '379px',
						},
						margin: 'auto',
					}}
				>
					<img src={modalImg1} alt='modal' width='100%' />
				</Box>
				<Stack direction='column'>
					{
						// Buttons
						Object.keys(answers).map((item) => (
							<Button
								variant='text'
								key={item}
								onClick={() => changeAnswer(item)}
								sx={{ justifyContent: 'flex-start' }}
							>
								<Box
									sx={{
										...ModalStyle.checkboxImg,
										backgroundColor: answers[item]
											? Colors.bookA2Square.blue
											: 'transaprent',
									}}
								></Box>

								<ParagraphModal>
									<span style={ModalStyle.textBold}>{item.split('.')[0]}.</span>
									{item.split('.')[1]}
								</ParagraphModal>
							</Button>
						))
					}
				</Stack>
			</Stack>
		</Box>

	/* 	Esto seria el código correcto
		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			>

			... contenido interactivo del ejercico,
				lo que esta dentro del Stack en este ejercicio ...
				
		</FormPostToDB> */
	)
}
