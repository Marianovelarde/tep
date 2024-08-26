import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise-3.module.css'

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
					Content={content}
					exerciseTitle={'4.- PRACTICE EXERCISES:'}
				/>
			</Modal>
		</>
	)
}

const content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Create Questions Using &apos;There is/are&apos;:
			</p>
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
	'(About a post office) ',
	'(About restaurants in a neighborhood)',
	'(About a playground for children) ',
]
