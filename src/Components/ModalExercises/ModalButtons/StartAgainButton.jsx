import { Button } from '@mui/material'
import styles from './ModalExercisesButtons.module.css'
import RefreshIcon from '@mui/icons-material/Refresh'
import useDeleteAnswers from '@/Components/bookComponents/globals/ModalHandler/useDeleteAnswers'

export default function StartAgainButton({ exerciseNum }) {
	const { handleDelete } = useDeleteAnswers({ exerciseNum: exerciseNum })
	return (
		<Button
			variant='outlined'
			startIcon={<RefreshIcon />}
			onClick={handleDelete}
			className={`${styles.button} ${styles.button_start_again}`}
		>
			Start again
		</Button>
	)
}
