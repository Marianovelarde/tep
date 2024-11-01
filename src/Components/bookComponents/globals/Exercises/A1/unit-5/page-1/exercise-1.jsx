import { useState } from 'react'
import {
	Grid,
	TextField,
	Typography,
	useMediaQuery,
	Box,
	Stack,
	Button,
} from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
//import useInput from '../../../useInput'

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
	const initialOptions = [
		{ item: 1, object: 'Books' },
		{ item: 2, object: 'Medicine' },
		{ item: 3, object: 'Fresh Vegetables' },
		{ item: 4, object: 'Movie Tickets' },
		{ item: 5, object: 'Sports Equipment' },
		{ item: 6, object: 'Laptop' },
		{ item: 7, object: 'Clothes' },
		{ item: 8, object: 'Art Supplies' },
		{ item: 9, object: 'Train Ticket' },
		{ item: 10, object: 'Coffee' },
	]

	const items = [
		{
			urlImage: 'pharmacy.png',
			letter: 'I',
			title: 'Pharmacy',
			name: 'pharmacy',
		},
		{
			urlImage: 'library.png',
			letter: 'J',
			title: 'Library',
			name: 'library',
		},
		{
			urlImage: 'supermarket.png',
			letter: 'G',
			title: 'Supermarket',
			name: 'supermarket',
		},
		{
			urlImage: 'cinema.png',
			letter: 'H',
			title: 'Cinema',
			name: 'cinema',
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
			title: 'Electronics Store',
			name: 'electronic-store',
		},
		{
			urlImage: 'clothing-store.png',
			letter: 'C',
			title: 'Clothing Store',
			name: 'clothing-store',
		},
		{
			urlImage: 'art-store.png',
			letter: 'D',
			title: 'Art Store',
			name: 'art-store',
		},
		{
			urlImage: 'train-station.png',
			letter: 'E',
			title: 'Train Station',
			name: 'train-station',
		},
		{
			urlImage: 'cafe.png',
			letter: 'F',
			title: 'Café',
			name: 'cafe',
		},
	];
	
	const answersList = {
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

	const [answers, changeAnswers] = useState(answersList)
	const [options, setOptions] = useState(initialOptions)
	const [draggedOption, setDraggedOption] = useState(null)
	const isSmallScreen = useMediaQuery('(max-width:600px)')

	const handleDragStart = (option) => {
		setDraggedOption(option)
	}

	const handleFieldDrop = (index) => {
		if (draggedOption) {
			const newAnswers = { ...answers }
			const prevAnswer = newAnswers[index]

			newAnswers[index] = draggedOption.object
			changeAnswers(newAnswers)

			setOptions(options.filter((opt) => opt.object !== draggedOption.object))

			if (prevAnswer) {
				setOptions([...options, { item: index, object: prevAnswer }])
			}
		}
		setDraggedOption(null) 
	}

	const handleClearAnswer = (index) => {
		const newAnswers = { ...answers }
		const clearedAnswer = newAnswers[index]

		if (clearedAnswer) {
			setOptions([...options, { item: index, object: clearedAnswer }])
		}

		newAnswers[index] = ''
		changeAnswers(newAnswers)
	}

	return (
		<Stack
			overflowY='auto'
			spacing={2}
			sx={{
				height: isSmallScreen ? '70vh' : 'auto',
				overflow: 'auto',
				maxHeight: '73vh',
				padding: '0.5rem',
				textAlign: 'center',
				margin: 'auto',
			}}
		>
			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<ParagraphModal>
					Match each object to the place in the city where you are most likely
					to find it. Write the letter of the correct place next to each object.
				</ParagraphModal>

				<Typography>Places:</Typography>

				<Grid
					container
					spacing={3}
					sx={{
						justifyContent: isSmallScreen ? 'flex-end' : 'flex-start',
						marginTop: isSmallScreen ? '0' : '1rem',
					}}
				>
					{items.map((item, index) => (
						<Grid item xs={6} sm={6} md={2} key={item.name}>
							<img
								src={`/modals/unit-5/${item.urlImage}`}
								alt={item.title}
								style={{
									width: isSmallScreen ? '55%' : '75%',
									height: 'auto',
									margin: '0 auto',
								}}
							/>
							<Typography
								sx={{
									fontWeight: 'bold',
									fontSize: '0.70rem',
									marginTop: '0.5rem',
								}}
							>
								{item.letter}. {item.title}
							</Typography>

							<div
								onDrop={() => handleFieldDrop(index + 1)}
								onDragOver={(e) => e.preventDefault()}
								style={{
									width: isSmallScreen ? '50%' : '70%',
									margin: '0 auto',
									marginTop: '1rem',
								}}
							>
								<TextField
									id={`standard-basic-${index + 1}`}
									type='text'
									variant='outlined'
									size='small'
									value={answers[index + 1] || ''}
									onChange={() => handleClearAnswer(index + 1)}
									sx={{
										width: '100%',
										fontSize: '0.875rem',
									}}
								/>
							</div>
						</Grid>
					))}
				</Grid>

				<Box
					display='grid'
					gap={2}
					sx={{ marginTop: '1.5rem' }}
					gridTemplateColumns={
						isSmallScreen ? 'repeat(2, 1fr)' : 'repeat(5, 1fr)'
					}
				>
					{options.map((option) => (
						<Button
							key={option.item}
							draggable
							onDragStart={() => handleDragStart(option)}
							sx={{ width: isSmallScreen ? '90%' : '85%', padding: '5px' }}
						>
							{option.object}
						</Button>
					))}
				</Box>
			</FormPostToDB>
		</Stack>
	)
}