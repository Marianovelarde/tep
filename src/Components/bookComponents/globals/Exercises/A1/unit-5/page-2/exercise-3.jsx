import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { useState } from 'react'
import styles from './exercise-3.module.css'

const formId = 'a1-u5-p2-e3'
const exerciseNum = 3
const exerciseTitle = '4.- Practice Exercises'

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
				Change the Following Sentences to Negative Form:
			</p>
			<form className={styles.main}>
				{items.map((item, index) => (
					<Item
						number={index + 1}
						text={item}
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
			<p className={styles.sentence}>
				<strong>{number}. </strong>
				{text}
			</p>
			<input required autoFocus={focus} className={styles.input} />
		</div>
	)
}

const items = [
	'There is a hospital near the park.',
	'There are many hotels in the downtown area.',
	'There is a cinema in my neighborhood.',
	'There are three banks on this street.',
	'There is a bus stop in front of my house',
]
