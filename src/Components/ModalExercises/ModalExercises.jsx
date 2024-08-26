import CloseIcon from '@mui/icons-material/Close'
import RefreshIcon from '@mui/icons-material/Refresh'
import SendIcon from '@mui/icons-material/Send'
import { Button, IconButton } from '@mui/material'
import { useRef } from 'react'
import styles from './ModalExercises.module.css'
import { useDispatch } from 'react-redux'
import { addExercise } from '@/Redux/Slices/completedExercisesSlice'

const ModalExercises = ({ close, Content, exerciseTitle }) => {
	const containerRef = useRef()
	// temporal hasta que este el estado global
	const student = true
	// temporal solo funciona con inputs
	const startAgain = () => {
		const form = containerRef.current.querySelector('form')
		const inputs = form.querySelectorAll('input')
		inputs.forEach((input) => {
			input.value = ''
		})
	}
	const dispatch = useDispatch()
	const handleSend = () => {
		// de prueba
		dispatch(addExercise({ book: 'A1', unit: 'unit-5', exerciseNumber: 1 }))
	}
	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<IconButton
					className={styles.closeContainer}
					sx={{ padding: '0px' }}
					onClick={close}
				>
					<CloseIcon sx={{ color: '#fff' }} />
				</IconButton>
			</div>
			<div className={styles.main} ref={containerRef}>
				<h1 className={styles.exerciseTitle}>{exerciseTitle}</h1>
				<Content />
			</div>
			<div className={styles.footer}>
				{student ? (
					<Button
						variant='outlined'
						startIcon={<RefreshIcon />}
						onClick={startAgain}
						className={styles.button}
					>
						Start again
					</Button>
				) : (
					<Button variant='outlined' className={styles.button}>
						Show answers
					</Button>
				)}
				<Button
					variant='contained'
					endIcon={<SendIcon />}
					className={styles.button}
					onClick={handleSend}
				>
					Send
				</Button>
			</div>
		</div>
	)
}

export default ModalExercises
