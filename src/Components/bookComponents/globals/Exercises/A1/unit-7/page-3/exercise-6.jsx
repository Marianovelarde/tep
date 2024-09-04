import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import {
	MenuItem,
	ListItemIcon,
	ListItemText,
	Stack,
	Box,
	FormControl,
	InputLabel,
	Select,
	FormHelperText,
	ListItem,
	List,
} from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import useButtonOverwrite from '../../../useButtonOverwrite'
import ExerciseButtonSelect from './ExerciseButtonSelect'
import SendExerciseService from '../../../utils/SendExerciseService'
import { useParams } from 'react-router-dom'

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
					exerciseTitle={'1.- At the Café'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const { unit, book } = useParams()
	const numExcercise = 6
	const options = {
		1: 'A dress',
		2: 'A part of shoes',
		3: 'A shopping bag',
		4: 'A shirt',
		5: 'A pair of trousers',
		6: 'A coat',
		7: 'A hat',
		8: 'A skirt',
		9: 'A blouse',
		10: 'A jacket',
	}

	function sendResponses(e, book, unit, numExcercise, answers) {
		e.preventDefault()
		console.log('Se dispara')
		SendExerciseService(book, unit, numExcercise, answers)
		console.log(answers)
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
	}

	console.log(answersList)

	const [answers, changeAnswers] = useButtonOverwrite(answersList)

	useEffect(() => {
		console.log(answers)
	}, [answers])


	return (
		<Box component='form' id='form' onSubmit={sendResponses}>
			<Stack sx={ModalStyle.stackContainerScroll}>
				<ParagraphModal>
					Match the Following Café Items with the Corresponding Picture:
				</ParagraphModal>

				<List
					sx={{
						display: 'flex',
						flexWrap: 'wrap',
						width: '100%',
					}}
				>
					{Object.values(options).map((key) => (
						<ListItem
							key={key}
							sx={{
								width: {
									xs: '30%',
									sm: '20%',
								},
							}}
						>
							<ParagraphModal bold={true} margin='0'>
								{key}
							</ParagraphModal>
						</ListItem>
					))}
				</List>

				<Stack
					sx={{
						flexDirection: 'row',
						gap: '4rem',
						flexWrap: 'wrap',
						justifyContent: 'space-evenly',
					}}
				>
					<ExerciseButtonSelect
						answers={answers}
						fx={changeAnswers}
						options={options}
					/>
				</Stack>
			</Stack>
		</Box>
	)
}
