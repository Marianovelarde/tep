import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-11.module.css'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '/modals/unit-6/Unit-6-A1-Track-13.mp3'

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
					exerciseTitle={'13.- LISTENING EXERCISE: A TYPICAL DAY'}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Listen to a daily schedule and note key activities:
			</p>
			<div className={styles.imagesContainer}>
				<img src='/modals/unit-6/cereal.png' alt='' />
				<img src='/modals/unit-6/yoga.png' alt='' />
				<img src='/modals/unit-6/pasta.png' alt='' />
			</div>
			<AudioPlayer archive={audio} />
			<form className={styles.itemsContainer}>
				{items.map((item, index) => (
					<Item
						number={index + 1}
						text={item.text}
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
	{ text: 'What time does the speaker usually wake up? ' },
	{ text: 'Where does the speaker work? ' },
	{ text: 'What does the speaker often do after work? ' },
	{ text: "What is the speaker's usual bedtime?" },
]
