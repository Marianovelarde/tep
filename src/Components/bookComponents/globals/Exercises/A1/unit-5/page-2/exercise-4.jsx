import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { useState } from 'react'
import styles from './exercise-3.module.css'

const formId = 'a1-u5-p2-e4'
const exerciseNum = 4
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
				Create Questions Using &apos;There is/are&apos;:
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
	'(About a post office) ',
	'(About restaurants in a neighborhood)',
	'(About a playground for children) ',
]
