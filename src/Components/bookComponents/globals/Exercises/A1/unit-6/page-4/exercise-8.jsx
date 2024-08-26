import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-8.module.css'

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
					exerciseTitle={'10.- VOCABULARY EXERCISE: ACTION VERBS'}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>Match the verbs with the pictures</p>
			<form className={styles.itemsContainer}>
				{items.map((item, index) => (
					<Item urlImage={item} key={index} />
				))}
			</form>
			<div className={styles.objectsContainer}>
				{objects.map((object, index) => (
					<p key={index} className={styles.object}>
						<strong>{index + 1}. </strong>
						{object}
					</p>
				))}
			</div>
		</div>
	)
}

const Item = ({ urlImage }) => {
	return (
		<div className={styles.item}>
			<div className={styles.imageContainer}>
				<img src={`/modals/unit-6/${urlImage}`} alt='' />
			</div>
			<div className={styles.inputContainer}>
				<input required className={styles.input} />
			</div>
		</div>
	)
}

const items = [
	'write.png',
	'dance.png',
	'stand.png',
	'sit.png',
	'sleep.png',
	'read.png',
	'eat.png',
	'jump.png',
	'swim.png',
	'run.png',
]

const objects = [
	'Eat',
	'Run',
	'Read',
	'Write',
	'Jump',
	'Swim',
	'Sit',
	'Stand',
	'Sleep',
	'Dance',
]
