
import { Stack, ButtonGroup, Box } from '@mui/material'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import useButtonOverwrite from '../../../useButtonOverwrite'
import img1 from '@/assets/modalMedia/A1/unit-3/page-4/modal_8.webp'
import ExerciseButton from './ExerciseButton'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p4-e8'
const exerciseNum = 8
// El nombre de este title esta mal escrito desde las rutas, copie exacto como esta alli
const exerciseTitle = '8.- Vocabul ary Exercise: foods and Frequency'
export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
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

	const [answers, changeAnswers] = useButtonOverwrite(answersList)

	// control
	useEffect(() => {
		console.log('useEffect', answers)
	}, [answers])

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Underline the adverb of frequency that best completes each sentence
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack sx={ModalStyle.stackColumn}>

					<Box sx={{
						width: {
							xs: '100%',
							sm: '539px',
						},
					}
					}>
						<img src={img1} alt='image' width='100%' />
					</Box>

					{questions.map((question, index) => (
						<>
							<ParagraphModal margin='0.15rem'>
								<span style={ModalStyle.textBold}>{question[0]} </span>
								{question[1]}

								<ButtonGroup variant='text' color='button' disableElevation>
									<ExerciseButton
										q={question[2][0]}
										idx={index}
										ans={answers}
										fx={changeAnswers}
									/>
									<ExerciseButton
										q={question[2][1]}
										idx={index}
										ans={answers}
										fx={changeAnswers}
									/>
									<ExerciseButton
										q={question[2][2]}
										idx={index}
										ans={answers}
										fx={changeAnswers}
									/>
								</ButtonGroup>

								{question[3]}
							</ParagraphModal>
						</>
					))}
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}
