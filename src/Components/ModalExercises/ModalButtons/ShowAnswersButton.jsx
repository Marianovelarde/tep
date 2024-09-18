import { Button, CircularProgress, Stack } from '@mui/material'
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
		}
		if (answerAcc === correctAns.data.length -1) {
			setAnswerAcc(0)
		}	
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
				<>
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
							className={[styles.button]}
							onClick={() => {
								handleToastNextAnswers()
							}}
						>
							Show next answer
						</Button>
					</Stack>
				</>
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
