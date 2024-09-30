import { useState } from 'react'
import styles from './exercise-2.module.css'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u5-p2-e2'
const exerciseNum = 2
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
				Use &apos;There is/are&apos; to Talk about your city.
			</p>
			<form className={styles.main} id='a1-u5-p2-e1'>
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
	)
}

const Item = ({ number, text, focus }) => {
	return (
		<div className={styles.item}>
			<strong className={styles.number}>{number}. </strong>
			<input autoFocus={focus} className={styles.input} required />
			<p>{text}</p>
		</div>
	)
}

const items = [
	{ name: 'museum', text: 'a museum in the city center. ' },
	{ name: 'several-schools', text: 'several schools in my area. ' },
	{ name: 'big-shopping', text: 'a big shopping mall near the river.  ' },
	{ name: 'many-cafes', text: 'many cafes on Main Street.' },
	{ name: 'beautiful-park', text: 'a beautiful park next to the library.' },
]
