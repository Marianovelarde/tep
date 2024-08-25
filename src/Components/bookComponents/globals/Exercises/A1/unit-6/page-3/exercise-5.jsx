import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-5.module.css'
import doctor from '/modals/unit-6/job-doctor.png'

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
					exerciseTitle={'6.- READING ACTIVITY: JOB DESCRIPTIONS'}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Read about a day in the life of a doctor.
			</p>
			<div className={styles.main}>
				<img src={doctor} alt='' />
				<p>
					Dr. Lee is a doctor. She works in a hospital. Every morning, Dr. Lee
					wakes up at 6 AM. She eats breakfast and drinks coffee. Then, she goes
					to the hospital. She sees many patients every day. She helps them feel
					better. Dr. Lee works hard. She loves her job because she likes to
					help people. In the evening, Dr. Lee goes home. She has dinner with
					her family. Then, she reads a book or watches TV. Dr. Lee goes to bed
					at 10 PM. She needs to rest for the next day.
				</p>
			</div>
			<form className={styles.itemsContainer}>
				{items.map((item, index) => (
					<Item
						number={index + 1}
						text={item}
						key={index}
						focus={index === 0}
					/>
				))}
			</form>
		</div>
	)
}

const Item = ({ number, text, focus }) => {
	return (
		<div className={styles.item}>
			<p className={styles.sentence}>
				<strong>{number}. </strong>
				{text}
			</p>
			<input required autoFocus={focus} className={styles.input} />
		</div>
	)
}

const items = [
	"What is Dr. Lee's job?",
	'Where does Dr. Lee work?',
	'What time does Dr. Lee wake up every morning?',
	'What does Dr. Lee do after having breakfast?',
	'What does Dr. Lee like about her job?',
	'How does Dr. Lee spend her evening? ',
	'What time does Dr. Lee go to bed?',
]
