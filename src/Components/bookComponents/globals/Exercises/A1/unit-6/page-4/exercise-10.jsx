import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-10.module.css'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)

	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'11.- GRAMMAR EXERCISE: ADVERBS OF FREQUENCY'}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Make sentences using adverbs of frequency:
			</p>
			<form className={styles.main}>
				<div className={styles.askAndTextarea}>
					<p>
						<strong>1.</strong> (Use &apos;usually&apos;)
					</p>
					<textarea required className={styles.textarea} />
				</div>
				<div className={styles.askAndTextarea}>
					<p>
						<strong>2.</strong> (Use &apos;sometimes&apos;)
					</p>
					<textarea required className={styles.textarea} />
				</div>
			</form>
		</div>
	)
}
