import { useState } from 'react'
import styles from './exercise-7.module.css'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '/modals/unit-6/Unit-6-A1-Track-12.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

	const formId = 'a1-u6-p4-e7'
	const exerciseNum = 7
	const exerciseTitle = '9.- Listening Exercise: Job routines'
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
				Listen to descriptions of jobs and identify the job title.
			</p>
			<AudioPlayer archive={audio} />
			<div className={styles.main}>
				<ul className={styles.list}>
					{items.map((item, index) => (
						<li className={styles.item} key={index}>
							<strong>{item}:</strong>
							<input required className={styles.input} />
						</li>
					))}
				</ul>
			</div>
		</div>
	)
}

const items = ['Speaker 1', 'Speaker 2', 'Speaker 3', 'Speaker 4', 'Speaker 5']
