import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-7.module.css'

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
					exerciseTitle={
						'8.- ASK ABOUT AND SAY WHERE PLACES ARE: GIVING DIRECTIONS'
					}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>Answer the Direction Questions:</p>
			<form className={styles.main}>
				<div className={styles.askAndTextarea}>
					<p>
						<strong>1.</strong>How can I get to the train station? <br />
						Response:
					</p>
					<textarea className={styles.textarea} required />
				</div>
				<div className={styles.askAndTextarea}>
					<p>
						<strong>2.</strong>Where is the nearest restroom?
						<br />
						Response:
					</p>
					<textarea className={styles.textarea} required />
				</div>
			</form>
		</div>
	)
}
