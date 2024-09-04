import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-1.module.css'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import jobs from '/modals/unit-6/jobs.png'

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
					exerciseTitle={'1.- VOCABULARY EXERCISE: JOB TITLES'}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Listen and practice the pronunciation of the following job
			</p>
			<AudioPlayer />
			<div className={styles.main}>
				<ol className={styles.list}>
					{items.map((item, index) => (
						<li className={styles.item} key={index}>
							{item}
						</li>
					))}
				</ol>
				<div className={styles.imageContainer}>
					<img src={jobs} alt='' />
				</div>
			</div>
		</div>
	)
}

const items = [
	'Teacher',
	'Nurse',
	'Engineer',
	'Chef',
	'Doctor',
	'Artist',
	'Mechanic',
	'Journalist',
	'Accountant',
	'Architect',
]
