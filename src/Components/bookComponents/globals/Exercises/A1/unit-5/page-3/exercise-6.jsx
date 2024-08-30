import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-6.module.css'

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
					exerciseTitle={'6.- READING ACTIVITY: SHORT PASSAGE ON A TOWN'}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Describe where you live: think about the place where you live, what
				makes it special?{' '}
			</p>
			<p className={styles.description}>
				write a short description talking about the most representative places
				in your town or neighborhood: &quot;In my neighborhood, there is a
				...&quot; <br />
				Ask About and Say Where Places Are: giving directions
			</p>
			<form className={styles.main}>
				<textarea required />
			</form>
		</div>
	)
}
