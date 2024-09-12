import { Button } from '@mui/material'
import styles from './ModalExercisesButtons.module.css'
import RefreshIcon from '@mui/icons-material/Refresh'
import { useContext } from 'react'
import { FrontBackContext } from '@/Context/FrontBackContext'

export default function StartAgainButton() {
	const { customFunctions } = useContext(FrontBackContext)
	const handleClick = () => {
		customFunctions.startAgain()
	}
	return (
		<Button
			variant='outlined'
			startIcon={<RefreshIcon />}
			onClick={handleClick}
			className={styles.button}
		>
			Start again
		</Button>
	)
}
