import { FrontBackContext } from '@/utils/FrontBackContext'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import SendIcon from '@mui/icons-material/Send'
import { Button } from '@mui/material'
import CircularProgress from '@mui/material/CircularProgress'
import { useContext } from 'react'
import styles from './ModalExercisesButtons.module.css'
import usePostAnswers from '@/Components/bookComponents/globals/Exercises/usePostAnswers'

export default function SendButton({ exercise, objectAnswers /* formId */ }) {

	const { status } = useContext(FrontBackContext)
	console.log('status', status);
	
		
	const { handleSubmit } = usePostAnswers({
		exercise: exercise,
		objectAnswers: objectAnswers,
	})
	

	const getIcon = () => {
		if (status.loading) return <CircularProgress size={20} />
		if (status.done) return <CheckCircleIcon />
		if (status.error) return <ErrorIcon />
		return <SendIcon />
	}

	const getLabel = () => {
		if (status.loading) return 'Loading...'
		if (status.done) return 'Done'
		if (status.error) return 'Error'
		return 'Send'
	}

	const getButtonClass = () => {
		if (status.loading) return `${styles.button} ${styles.loading}`
		if (status.done) return `${styles.button} ${styles.done}`
		if (status.error) return `${styles.button} ${styles.error}`
		return `${styles.button} ${styles.default}`
	}
	return (
		<Button
			variant='contained'
			endIcon={getIcon()}
			disabled={status.loading || status.done}
			className={getButtonClass()}
			type='submit'
			// form={formId}
			onClick={()=> handleSubmit()}
		>
			{getLabel()}
		</Button>
	)
}
