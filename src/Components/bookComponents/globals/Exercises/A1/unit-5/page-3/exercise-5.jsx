import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { useState } from 'react'
import styles from './exercise-5.module.css'
import smallTown from '/modals/unit-5/small-town.png'

const formId = 'a1-u5-p3-e5'
const exerciseNum = 5
const exerciseTitle = '6.- Reading Activity: Short Passage on a Town'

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
			<p className={styles.instructions}>Read about a small town and answer:</p>
			<div className={styles.main}>
				<img src={smallTown} alt='' />
				<p>
					Welcome to Green Valley, a small and quiet town in the countryside.
					Green Valley is famous for its beautiful nature. There are many trees
					and a big lake where people can fish and swim. The town has a long
					history and a famous old church that is 100 years old. In Green
					Valley, there are two schools. One is near the church, and the other
					is by the lake. People in Green Valley are friendly and they like to
					help each other. Every year, many tourists come to see the nature and
					the old church.
				</p>
			</div>
			<form className={styles.itemsContainer}>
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

const items = ['What is the town famous for? ', 'How many schools  are there?']
