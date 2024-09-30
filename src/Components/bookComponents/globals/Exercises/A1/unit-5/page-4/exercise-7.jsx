import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { useState } from 'react'
import styles from './exercise-7.module.css'


const formId = 'a1-u5-p4-e7'
const exerciseNum = 7
const exerciseTitle = '8.- Ask About and Say Where Places Are: giving directions'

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
			<p className={styles.instructions}>Answer the Direction Questions:</p>
			<form className={styles.main}>
				<div className={styles.askAndTextarea}>
					<p>
						<strong>1.</strong>How can I get to the train station? <br />
						Response:
					</p>
					<textarea className={styles.textarea} required />
				</div>
				<div className={styles.askAndTextarea}>
					<p>
						<strong>2.</strong>Where is the nearest restroom?
						<br />
						Response:
					</p>
					<textarea className={styles.textarea} required />
				</div>
			</form>
		</div>
	)
}
