import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-9.module.css'
import mapImage from '/modals/unit-5/map-10.png'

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
			<p className={styles.instructions}>
				Create simple directions for given locations:
			</p>
			<div className={styles.imageContainer}>
				<img src={mapImage} alt='' />
			</div>
			<form className={styles.main}>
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

const Item = ({ text, focus }) => {
	return (
		<div className={styles.item}>
			<p className={styles.sentence}>{text}</p>
			<input required autoFocus={focus} className={styles.input} />
		</div>
	)
}

const items = [
	'Where is the post office? ',
	'Is there a bank on first avenue?',
	'Where is the café?',
	'How can I get to the library?',
]
