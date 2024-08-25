import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem, Modal } from '@mui/material'
import { useState } from 'react'
import styles from './exercise-2.module.css'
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
				Use &apos;There is/are&apos; to Talk about your city.
			</p>
			<form className={styles.main} id='a1-u5-p2-e1'>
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
			<strong className={styles.number}>{number}. </strong>
			<input autoFocus={focus} className={styles.input} required />
			<p>{text}</p>
		</div>
	)
}

const items = [
	{ name: 'museum', text: 'a museum in the city center. ' },
	{ name: 'several-schools', text: 'several schools in my area. ' },
	{ name: 'big-shopping', text: 'a big shopping mall near the river.  ' },
	{ name: 'many-cafes', text: 'many cafes on Main Street.' },
	{ name: 'beautiful-park', text: 'a beautiful park next to the library.' },
]
