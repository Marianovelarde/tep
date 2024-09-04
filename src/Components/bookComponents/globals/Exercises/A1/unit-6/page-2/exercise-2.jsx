import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useState } from 'react'
import styles from './exercise.module.css'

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
					exerciseTitle={'4.- PRACTICE EXERCISES:'}
				/>
			</Modal>
		</>
	)
}

const Content = () => {
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Write sentences in the present simple about different jobs:
			</p>
			<div className={styles.main}>
				<form className={styles.main}>
					{items.map((item, index) => (
						<Item
							number={index + 1}
							text={item.text}
							urlImage={item.urlImage}
							key={index}
							focus={index === 0}
						/>
					))}
				</form>
			</div>
		</div>
	)
}
const Item = ({ number, text, focus, urlImage }) => {
	return (
		<div className={styles.item}>
			<div className={styles.textAndInput}>
				<strong className={styles.number}>{number}. </strong>
				<p>{text[0]}</p>
				<input required autoFocus={focus} className={styles.input} />
				<p>{text[1]}</p>
			</div>
			<div className={styles.imageContainer}>
				<img src={`/modals/unit-6/${urlImage}`} alt='' />
			</div>
		</div>
	)
}

const items = [
	{ text: ['A teacher', '(teach) students.'], urlImage: 'p2-teach.png' },
	{ text: ['A chef', '(cook) food in a restaurant'], urlImage: 'p2-cook.png' },
]
