import { useState } from 'react'
import styles from './exercise-6.module.css'
import chef from '/modals/unit-6/chef.png'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u6-p3-e6'
const exerciseNum = 6
const exerciseTitle = '7.- Writing Exercise: Simple Job Description'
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
				Write description of a chef&apos;s job
			</p>
			<div className={styles.imageContainer}>
				<img src={chef} alt='' />
			</div>
			<form className={styles.main}>
				<textarea required />
			</form>
		</div>
	)
}
