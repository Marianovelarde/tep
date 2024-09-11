import { Button, CircularProgress } from '@mui/material'
import styles from './ModalExercisesButtons.module.css'
import { useContext } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import { FormContext } from '@/Components/bookComponents/globals/Exercises/utils/FormContext'

export default function ShowAnswersButton() {
	const { status, customFunctions } = useContext(FormContext)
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
		return 'Show answers'
	}

	const getButtonClass = () => {
		if (status.loading) return `${styles.button} ${styles.loading}`
		if (status.done) return `${styles.button} ${styles.done}`
		if (status.error) return `${styles.button} ${styles.error}`
		return `${styles.button} ${styles.default}`
	}
	return (
		<Button
			endIcon={getIcon()}
			disabled={status.loading || status.done}
			className={getButtonClass()}
			onClick={customFunctions.showAnswers}
			variant='outlined'
		>
			{getLabel()}
		</Button>
	)
}
