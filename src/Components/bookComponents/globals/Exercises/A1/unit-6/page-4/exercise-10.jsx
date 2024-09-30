import { useState } from 'react'
import styles from './exercise-10.module.css'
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
				Make sentences using adverbs of frequency:
			</p>
			<form className={styles.main}>
				<div className={styles.askAndTextarea}>
					<p>
						<strong>1.</strong> (Use &apos;usually&apos;)
					</p>
					<textarea required className={styles.textarea} />
				</div>
				<div className={styles.askAndTextarea}>
					<p>
						<strong>2.</strong> (Use &apos;sometimes&apos;)
					</p>
					<textarea required className={styles.textarea} />
				</div>
			</form>
		</div>
	)
}
