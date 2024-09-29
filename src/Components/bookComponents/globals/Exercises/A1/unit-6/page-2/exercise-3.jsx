import { useState } from 'react'
import styles from './exercise.module.css'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u6-p2-e3'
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
			<p className={styles.instructions}>Make negative sentences about jobs:</p>
			<div className={styles.main}>
				<form className={styles.main}>
					{items.map((item, index) => (
						<Item
							number={index + 1}
							text={item.text}
							urlImage={item.urlImage}
							key={index}
							focus={index === 0}
						/>
					))}
				</form>
			</div>
		</div>
	)
}
const Item = ({ number, text, focus, urlImage }) => {
	return (
		<div className={styles.item}>
			<div className={styles.textAndInput}>
				<strong className={styles.number}>{number}. </strong>
				<p>{text[0]}</p>
				<input required autoFocus={focus} className={styles.input} />
				<p>{text[1]}</p>
			</div>
			<div className={styles.imageContainer}>
				<img src={`/modals/unit-6/${urlImage}`} alt='' />
			</div>
		</div>
	)
}

const items = [
	{
		text: ['A shop assistant', '(not work) in an office.'],
		urlImage: 'p2-work.png',
	},
	{ text: ['A driver', '(not teach) at a school'], urlImage: 'p2-driver.png' },
]
