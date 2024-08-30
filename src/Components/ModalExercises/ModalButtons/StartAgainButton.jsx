import { Button } from '@mui/material'
import styles from './ModalExercisesButtons.module.css'
import RefreshIcon from '@mui/icons-material/Refresh'
import { useContext } from 'react'
import { FormContext } from '@/Components/bookComponents/globals/Exercises/utils/FormContext'

export default function StartAgainButton() {
	const { customFunctions } = useContext(FormContext)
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
