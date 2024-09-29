import { useState } from 'react'
import styles from './exercise-8.module.css'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

	const formId = 'a1-u6-p4-e8'
	const exerciseNum = 8
	const exerciseTitle = '10.- Vocabulary exercise: Action verbs'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)

	return (
		<ModalContainer
		open={open}
		handleClick={handleClick}
		handleClose={handleClose}
		exercise={exercise}
		exerciseTitle={exerciseTitle}
		Content={Content}
		formId={formId}
		exerciseNum={exerciseNum}
	/>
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
