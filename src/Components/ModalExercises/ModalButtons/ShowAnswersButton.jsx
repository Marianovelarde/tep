import { Button, CircularProgress, Divider, Stack } from '@mui/material'
import styles from './ModalExercisesButtons.module.css'
import { useContext, useEffect, useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import { FrontBackContext } from '@/Context/FrontBackContext'
import useGetCorrectAnswers from '@/Components/bookComponents/globals/ModalHandler/useGetCorrectAnswers'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

export default function ShowAnswersButton({ exerciseNum }) {
	const { handleGetCorrectAnswers } = useGetCorrectAnswers({
		exerciseNum: exerciseNum,
	})
	const [correctAns, setCorrectAns] = useState(null)
	const [showButtons, setShowButtons] = useState(false)

	useEffect(() => {
		const getCorrectAnswers = async () => {
			const response = await handleGetCorrectAnswers()
			setCorrectAns(response)
		}
		getCorrectAnswers()
	}, [])

	useEffect(() => {
		if (correctAns !== null) {
			console.log('Correct answers:', correctAns.data[1].answer)
			setShowButtons(true)
		}
	}, [correctAns])

	return (
		<Stack
			direction='column'
			sx={{
				gap: '1rem',
				margin: '1rem auto',
				width: '80%',
				alignItems: 'center',
			}}
		>
			{showButtons ? (
				<Stack
					direction='row'
					sx={{
						gap: '5rem',
					}}
				>
					<Button className={[styles.button, styles.default]}>
						Show all answers
					</Button>
					<Button className={[styles.button, styles.default]}>
						Show next answer
					</Button>
				</Stack>
			) : (
				<ParagraphModal bold={true} italic={true} accent={true}>
					<span className={styles.loading_animation}>
						Loading corrects answers
						<CircularProgress size={20} sx={{ marginLeft: '.5rem' }} />
					</span>
				</ParagraphModal>
			)}

			<Stack
				direction='row'
				sx={{ width: '100%', justifyContent: 'center', background: 'aqua' }}
			>
				{' '}
				dfd{' '}
			</Stack>
		</Stack>
	)
}
