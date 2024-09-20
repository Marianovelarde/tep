import { FrontBackContext } from '@/Context/FrontBackContext'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import SendIcon from '@mui/icons-material/Send'
import { Button } from '@mui/material'
import CircularProgress from '@mui/material/CircularProgress'
import { useContext } from 'react'
import styles from './ModalExercisesButtons.module.css'

export default function SendButton({ formId }) {
	const { status } = useContext(FrontBackContext)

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
		if (status.delete) return 'Connecting...'
		return 'Send'
	}

	const getButtonClass = () => {
		if (status.loading) return `${styles.button} ${styles.loading}`
		if (status.done) return `${styles.button} ${styles.done}`
		if (status.error) return `${styles.button} ${styles.error}`
		if (status.delete) return `${styles.button} ${styles.delete}`
		return `${styles.button}`
	}

	return (
		<Button
			variant='contained'
			endIcon={getIcon()}
			disabled={status.loading || status.done}
			className={getButtonClass()}
			type='submit'
			form={formId}
		>
			{getLabel()}
		</Button>
	)
}
