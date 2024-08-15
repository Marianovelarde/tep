import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import {
	MenuItem,
	ListItemIcon,
	ListItemText,
	Typography,
	Button,
	Stack,
} from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
import Paragraph from '@/Components/bookComponents/globals/ParagraphModal'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { Colors } from '@/utils/Colors'
import { image } from '@/assets/modalMedia/A1/unit-3/page-1/modal_1.jpg'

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
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'1.- Vocabulary exercise: match food with quantities'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	/* const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	} */

	
	const [answer, setAnswer] = useState({
		'1. Cheese': false,
		'2. Milk': false,
		'3. Apples': false,
		'4. Juice': false,
		'5. Watermelon': false,
		'6. Onion': false,
		'7. Pizza': false,
		'8. Hamburger': false,
	})

	const changeAnswer = (item) => {
		setAnswer((prevAnswer) => ({
			...prevAnswer,
			[item]: !prevAnswer[item],
		}))
	}

	useEffect(() => {
		console.log(answer)
	}, [answer])

	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				paddingLeft: '2rem',
				gap: '2rem',
				paddingTop: '1rem',
				paddingBottom: '2rem',
			}}
		>
			<ParagraphModal>
				Look at the following picture. What do you see in the fridge? Check the
				correct answers:
			</ParagraphModal>


<Stack direction='column' sx={{
	width: '50%'
}}>

<img src={image} alt='modal'  />

			{
			// Buttons
			Object.keys(answer).map((item) => (
				<Button
					variant='text'
					key={item}
					onClick={() => changeAnswer(item)}
					sx={{ width: '200px', justifyContent: 'flex-start' }}
				>
					<Box
						sx={{
							width: 32,
							height: 32,
							border: `1px solid ${Colors.lightGray.main}`,
							borderRadius: '4px',
							backgroundColor: answer[item]
								? Colors.bookA2Square.blue
								: 'transaprent',
							marginRight: '1rem',
						}}
					></Box>

					<Paragraph>
						<span style={{ fontWeight: 'bold' }}> {item.split('.')[0]}. </span>
						{item.split('.')[1]}
					</Paragraph>
				</Button>
			))}
			</Stack>
		</Box>
	)
}
