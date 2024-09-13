import { useEffect, useState } from 'react'
import styles from './exercise.module.css'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import useButtonOverwrite from '../../../useButtonOverwrite'
import ExerciseButtonSelect from './ExerciseButtonSelect'

const formId = 'a1-u5-p1-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Vocabulary'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)

	return (
		<ModalContainer
			open={open}
			handleClick={handleClick}
			handleClose={handleClose}
			exerciseTitle={exerciseTitle}
			exercise={exercise}
			Content={Content}
			formId={formId}
			exerciseNum={exerciseNum}
		/>
	)
}
const Content = () => {
	const objects = {
		1: 'Books',
		2: 'Medicine',
		3: 'Fresh Vegetables',
		4: 'Movie Tickets',
		5: 'Sports Equipment',
		6: 'Laptop',
		7: 'Clothes',
		8: 'Art Supplies',
		9: 'Train Ticket',
		10: 'Coffee',
	}

	const answersList = {
		0: null, // fix MUI, no render
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
		8: '',
		9: '',
		10: '',
	}

	const items = [
		{
			urlImage: null,
			letter: null,
			title: null,
			name: null,
		},
		{
			urlImage: 'sport-store.png',
			letter: 'A',
			title: 'Sports Store',
			name: 'sports-store',
		},
		{
			urlImage: 'electronics-store.png',
			letter: 'B',
			name: 'electronic-store',
			title: 'Electronics Store',
		},
		{
			urlImage: 'clothing-store.png',
			letter: 'C',
			name: 'clothing-store',
			title: 'Clothing Store',
		},
		{
			urlImage: 'art-store.png',
			letter: 'D',
			name: 'art-store',
			title: 'Art Store',
		},
		{
			urlImage: 'train-station.png',
			letter: 'E',
			name: 'train-station',
			title: 'Train Station',
		},
		{
			urlImage: 'cafe.png',
			letter: 'F',
			name: 'cafe',
			title: 'Café',
		},
		{
			urlImage: 'supermarket.png',
			letter: 'G',
			name: 'supermarket',
			title: 'Supermarket',
		},
		{
			urlImage: 'cinema.png',
			letter: 'H',
			name: 'cinema',
			title: 'Cinema',
		},
		{
			urlImage: 'pharmacy.png',
			letter: 'I',
			name: 'pharmacy',
			title: 'Pharmacy',
		},
		{
			urlImage: 'library.png',
			letter: 'J',
			name: 'library',
			title: 'Library',
		},
	]

	const [answers, changeAnswers] = useButtonOverwrite(answersList)
	/* 
	useEffect(() => {
		console.log(answers)
	}, [answers])
 */
	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Instructions: Match each object to the place in the city where you are
				most likely to find it. Write the letter of the correct place next to
				each object.
			</p>
			<p className={styles.title}>Places:</p>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<div className={styles.itemsContainer}>
					<ExerciseButtonSelect
						answers={answers}
						fx={changeAnswers}
						options={objects}
						item={items}
					/>
				</div>
			</FormPostToDB>

			<p className={styles.objectTitle}>
				<strong>Objects:</strong>
			</p>
			<div className={styles.objectsContainer}>
				{Object.values(objects).map((object, index) => (
					<p key={index} className={styles.object}>
						<strong>{index + 1}. </strong>
						{object}
					</p>
				))}
			</div>
		</div>
	)
}
