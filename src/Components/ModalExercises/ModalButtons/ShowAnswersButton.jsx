import { Box, Button, CircularProgress, Stack } from '@mui/material'
import styles from './ModalExercisesButtons.module.css'
import { useEffect, useState } from 'react'

import useGetCorrectAnswers from '@/Components/bookComponents/globals/ModalHandler/useGetCorrectAnswers'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { modalToastAllAnswers, modalToastNextAnswers } from './modalToast'

export default function ShowAnswersButton({ exerciseNum }) {
	const { handleGetCorrectAnswers } = useGetCorrectAnswers({
		exerciseNum: exerciseNum,
	})
	const [correctAns, setCorrectAns] = useState(null)
	const [showButtons, setShowButtons] = useState(false)

	const [answerAcc, setAnswerAcc] = useState(0)

	useEffect(() => {
		const getCorrectAnswers = async () => {
			const response = await handleGetCorrectAnswers()
			setCorrectAns(response)
		}
		getCorrectAnswers()
	}, [])

	useEffect(() => {
		if (correctAns !== null) {
			// console.log('Correct answers:', correctAns.data[1].answer)
			setShowButtons(true)
		}
	}, [correctAns])

	const handleToastAllAnswers = () => {
		modalToastAllAnswers(correctAns)
	}

	const handleToastNextAnswers = () => {
		if (answerAcc <= correctAns.data.length - 1) {
			modalToastNextAnswers(correctAns, answerAcc)
			setAnswerAcc(answerAcc + 1)	
			console.log('Answer acc:', answerAcc);
		}
		if (answerAcc === correctAns.data.length -1) {
			setAnswerAcc(0)
		}
		
		console.log('Answer acc:', answerAcc);
		
	}

	return (
		<Stack
			direction='column'
			sx={{
				gap: '1rem',
				margin: '1rem auto',
				width: '100%',
				alignItems: 'center',
			}}
		>
			{showButtons ? (
				<Box>
					<Stack
						direction='row'
						sx={{
							gap: '5rem',
						}}
					>
						<Button
							className={[styles.button]}
							onClick={() => {
								handleToastAllAnswers()
							}}
						>
							Show all answers
						</Button>
						<Button
							className={[styles.button, styles.default]}
							onClick={() => {
								handleToastNextAnswers()
							}}
						>
							Show next answer
						</Button>
					</Stack>

					<Stack
						direction='column'
						sx={{
							width: '100%',
							background: '#fff',
							padding: '1rem',
							boxShadow: '1px 1px 7px #555',
							borderRadius: '1rem',
							flexWrap: 'wrap',
							gap: '1rem',
						}}
					></Stack>
				</Box>
			) : (
				<ParagraphModal bold={true} italic={true} accent={true}>
					<span className={styles.loading_animation}>
						Loading corrects answers
						<CircularProgress size={20} sx={{ marginLeft: '.5rem' }} />
					</span>
				</ParagraphModal>
			)}
		</Stack>
	)
}
