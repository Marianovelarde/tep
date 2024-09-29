import { useState } from 'react'
import styles from './exercise-9.module.css'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u6-p4-e9'
const exerciseNum = 9
const exerciseTitle = '11.- Grammar exercise: Adverbs of frequency'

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
			<p className={styles.instructions}>
				Fill in the blanks with an adverb of frequency:
			</p>
			<div className={styles.main}>
				<form className={styles.main}>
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
		</div>
	)
}
const Item = ({ number, text, focus }) => {
	return (
		<div className={styles.item}>
			<div className={styles.textAndInput}>
				<strong className={styles.number}>{number}. </strong>
				<p>{text[0]}</p>
				<input required autoFocus={focus} className={styles.input} />
				<p>{text[1]}</p>
			</div>
		</div>
	)
}

const items = [
	{ text: ['I', '(sometimes) play football after school.'] },
	{ text: ['My sister', '(never) watches horror movies.'] },
]
