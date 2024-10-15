import { useState } from 'react'
import {
	Grid,
	TextField,
	Typography,
	useMediaQuery,
	Box,
	Stack,
} from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'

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
	const options = [
		{
			item: 1,
			object: 'Books',
		},
		{
			item: 2,
			object: 'Medicine',
		},
		{
			item: 3,
			object: 'Fresh Vegetables',
		},
		{
			item: 4,
			object: 'Movie Tickets',
		},
		{
			item: 5,
			object: 'Sports Equipment',
		},
		{
			item: 6,
			object: 'Laptop',
		},
		{
			item: 7,
			object: 'Clothes',
		},
		{
			item: 8,
			object: 'Art Supplies',
		},
		{
			item: 9,
			object: 'Train Ticket',
		},
		{
			item: 10,
			object: 'Coffee',
		},
	]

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
	const [answers, changeAnswers] = useInput({ answersList })
	const isSmallScreen = useMediaQuery('(max-width:600px)')
	


	return (
		<Stack
			overflowY='auto'
			sx={{
				...ModalStyle.stackContainer,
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

							<TextField id={`standard-basic-${index + 1}`}
							type='text'
								variant='outlined'
								size='small'
								value={answers[index + 1] || ''}
								onChange={(event) => {
									const inputValue = event.target.value;									
									changeAnswers(index + 1, inputValue);
								}}
								sx={{
									marginTop: '1rem',
									width: isSmallScreen ? '50%' : '70%',
									padding: '0',
									fontSize: '0.875rem',
								}}
							/>
						</Grid>
					))}
				</Grid>

				{/* Lista de opciones */}
				<Box
					display='grid'
					gap={2}
					sx={{ marginTop: '1.5rem' }}
					gridTemplateColumns={
						isSmallScreen ? 'repeat(3, 1fr)' : 'repeat(5, 1fr)'
					}
				>
					{options.map((option) => (
						<Box
							key={option.item}
							sx={{ display: 'flex', alignItems: 'center' }}
						>
							<Typography
								sx={{
									fontWeight: 'bold',
									marginRight: '0.5rem',
									fontSize: isSmallScreen ? '0.65rem' : '0.875rem',
								}}
							>
								{option.item}.
							</Typography>
							<Typography
								sx={{ fontSize: isSmallScreen ? '0.65rem' : '0.875rem' }}
							>
								{option.object}
							</Typography>
						</Box>
					))}
				</Box>
			</FormPostToDB>
		</Stack>
	)
}
