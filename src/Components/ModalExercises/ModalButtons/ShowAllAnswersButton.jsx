import { Button, CircularProgress } from '@mui/material'
import styles from './ModalExercisesButtons.module.css'
import { useContext, useEffect, useState } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import { FrontBackContext } from '@/Context/FrontBackContext'
import useGetCorrectAnswers from '@/Components/bookComponents/globals/ModalHandler/useGetCorrectAnswers'

export default function ShowAllAnswersButton({exerciseNum, thisAnswer = false}) {
	const { status } = useContext(FrontBackContext)
	const getIcon = () => {
		if (status.loading) return <CircularProgress size={20} />
		if (status.done) return <CheckCircleIcon />
		if (status.error) return <ErrorIcon />
		return null
	}

	const getLabel = () => {
		if (status.loading) return 'Loading answers'
		if (status.done) return 'Answers ready'
		if (status.error) return 'Error'
		const label = thisAnswer ? 'Show next answer' : 'Show all answers'
		return label
	}

	const getButtonClass = () => {
		if (status.loading) return `${styles.button} ${styles.loading}`
		if (status.done) return `${styles.button} ${styles.done}`
		if (status.error) return `${styles.button} ${styles.error}`
		return `${styles.button} ${styles.default}`
	}

/* 
	const {handleGetCorrectAnswers} = useGetCorrectAnswers({exerciseNum: exerciseNum})
	const {handleGetThisCorrectAnswers} = useGetCorrectAnswers({exerciseNum: exerciseNum})

	const [correctAns, setCorrectAns] = useState({})
	useEffect(() => {
		const getCorrectAnswers = async () => {
			const response = await handleGetCorrectAnswers()
			setCorrectAns(response)
		}
		getCorrectAnswers()
	}, [])

	console.log('Correct answers:', correctAns);
	 */


	return (
		<Button
			endIcon={getIcon()}
			disabled={status.loading || status.done}
			className={getButtonClass()}
			// onClick={thisAnswer ? handleGetThisCorrectAnswers : handleGetCorrectAnswers}
		>
			{getLabel()}
		</Button>
	)
}

