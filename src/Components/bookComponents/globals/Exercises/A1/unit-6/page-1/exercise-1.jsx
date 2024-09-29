import { useState } from 'react'
import styles from './exercise-1.module.css'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import jobs from '/modals/unit-6/jobs.png'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u6-p1-e1'
const exerciseNum = 1
const exerciseTitle ='1.- Vocabulary exercise: Job titles'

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
				Listen and practice the pronunciation of the following job
			</p>
			<AudioPlayer />
			<div className={styles.main}>
				<ol className={styles.list}>
					{items.map((item, index) => (
						<li className={styles.item} key={index}>
							{item}
						</li>
					))}
				</ol>
				<div className={styles.imageContainer}>
					<img src={jobs} alt='' />
				</div>
			</div>
		</div>
	)
}

const items = [
	'Teacher',
	'Nurse',
	'Engineer',
	'Chef',
	'Doctor',
	'Artist',
	'Mechanic',
	'Journalist',
	'Accountant',
	'Architect',
]
