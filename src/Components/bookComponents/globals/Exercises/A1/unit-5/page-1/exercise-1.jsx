import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { Button, ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'
import { useContext, useEffect, useState } from 'react'
import styles from './exercise.module.css'
import FormsExercise from '../../../FormsExercise'
import useGetCorrectAnswers from '../../../useGetCorrectAnswers'
import { FrontBackContext } from '@/utils/FrontBackContext'

const formId = 'a1-u5-p1-e1'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)

	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal open={open} onClose={handleClose}>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'1.- VOCABULARY'}
					formId={formId}
				/>
			</Modal>
		</>
	)
}
const Content = () => {
	const {data} = useGetCorrectAnswers({ exercise: 1 })
console.log('data exercise',data) 

	const { book, unit, postAnswers } = useContext(FrontBackContext)

	const objectAnswers = {
		1: 'Latte',
		2: 'Sandwich',
		3: 'Cappuccino',
		4: 'Muffin',
		5: 'Espresso',
		6: 'Salad',
		7: 'Smoothie',
		8: 'Scone',
		9: 'Iced Tea',
		10: 'Bagel',
	}

	const handleSubmit = async (event) => {
		event.preventDefault()
		
		const answers = {
			book: book,
			chapter: unit,
			exerciseNum: 1,
			studentAnswers: objectAnswers
		}
		console.log(answers)

		const response = await postAnswers(answers)
		console.log(response)
	}

 

	/* const options = {
		1: 'Latte',
		2: 'Sandwich',
		3: 'Cappuccino',
		4: 'Muffin',
		5: 'Espresso',
		6: 'Salad',
		7: 'Smoothie',
		8: 'Scone',
		9: 'Iced Tea',
		10: 'Bagel',
	}
 */
	const answers = {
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

	return (
		<div className={styles.container}>
			<p className={styles.instructions}>
				Instructions: Match each object to the place in the city where you are
				most likely to find it. Write the letter of the correct place next to
				each object.
			</p>
			<p className={styles.title}>Places:</p>

			{/* <FormsExercise formId={formId} objectAnswers={answers}>
				<div className={styles.itemsContainer}>
					{items.map((item, index) => (
						<Item {...item} key={index} />
					))}
				</div>
			</FormsExercise> */}
				<form id={formId} 
				// onSubmit={()=> handleSubmit()}
				>
					<Button type='submit' onClick={handleSubmit}>Submit</Button>
				<div className={styles.itemsContainer}>
					{items.map((item, index) => (
						<Item {...item} key={index} />
					))}
				</div>
		</form>

			<p className={styles.objectTitle}>
				<strong>Objects:</strong>
			</p>
			<div className={styles.objectsContainer}>
				{objects.map((object, index) => (
					<p key={index} className={styles.object}>
						<strong>{index + 1}. </strong>
						{object}
					</p>
				))}
			</div>
		</div>
	)
}

const Item = ({ urlImage, letter, title, name }) => {
	return (
		<div className={styles.item}>
			<div className={styles.imageContainer}>
				<img src={`/modals/unit-5/${urlImage}`} alt='' />
			</div>
			<p className={styles.titleItem}>
				<strong>{letter}. </strong>
				{title}
			</p>
			<div className={styles.inputContainer}>
				<input name={name} className={styles.input} required />
			</div>
		</div>
	)
}

const items = [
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

const objects = [
	'Books',
	'Medicine',
	'Fresh Vegetables',
	'Movie Tickets',
	'Sports Equipment',
	'Laptop',
	'Clothes',
	'Art Supplies',
	'Train Ticket',
	'Coffee',
]
