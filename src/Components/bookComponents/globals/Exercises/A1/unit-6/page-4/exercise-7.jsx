import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-7.module.css'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '/modals/unit-6/Unit-6-A1-Track-12.mp3'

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
					exerciseTitle={'9.- LISTENING EXERCISE: JOB ROUTINES'}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Listen to descriptions of jobs and identify the job title.
			</p>
			<AudioPlayer archive={audio} />
			<div className={styles.main}>
				<ul className={styles.list}>
					{items.map((item, index) => (
						<li className={styles.item} key={index}>
							<strong>{item}:</strong>
							<input required className={styles.input} />
						</li>
					))}
				</ul>
			</div>
		</div>
	)
}

const items = ['Speaker 1', 'Speaker 2', 'Speaker 3', 'Speaker 4', 'Speaker 5']
