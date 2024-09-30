import { useState } from 'react'
import styles from './exercise-9.module.css'
import mapImage from '/modals/unit-5/map-10.png'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u5-p4-e9'
const exerciseNum = 9
const exerciseTitle ='10.- Reading Activity: Map reading'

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
				Create simple directions for given locations:
			</p>
			<div className={styles.imageContainer}>
				<img src={mapImage} alt='' />
			</div>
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

const Item = ({ text, focus }) => {
	return (
		<div className={styles.item}>
			<p className={styles.sentence}>{text}</p>
			<input required autoFocus={focus} className={styles.input} />
		</div>
	)
}

const items = [
	'Where is the post office? ',
	'Is there a bank on first avenue?',
	'Where is the café?',
	'How can I get to the library?',
]
