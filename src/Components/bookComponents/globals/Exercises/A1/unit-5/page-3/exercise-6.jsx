import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { useState } from 'react'
import styles from './exercise-6.module.css'

const formId = 'a1-u5-p3-e6'
const exerciseNum = 6
const exerciseTitle = '7.- Writing Exercise: My neighborhood'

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
				Describe where you live: think about the place where you live, what
				makes it special?{' '}
			</p>
			<p className={styles.description}>
				write a short description talking about the most representative places
				in your town or neighborhood: &quot;In my neighborhood, there is a
				...&quot; <br />
				Ask About and Say Where Places Are: giving directions
			</p>
			<form className={styles.main}>
				<textarea required />
			</form>
		</div>
	)
}
