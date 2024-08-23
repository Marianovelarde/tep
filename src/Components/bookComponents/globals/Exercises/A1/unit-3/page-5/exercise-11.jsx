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
} from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import img1 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_1.webp'
import img2 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_2.webp'
import img3 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_3.webp'
import img4 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_4.webp'
import img5 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_5.webp'
import img6 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_6.webp'
import img7 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_7.webp'
import img8 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_8.webp'
import img9 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_9.webp'
import img10 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_10.webp'
import { Colors } from '@/utils/Colors'
import useButtonOverwrite from '../../../useButtonOverwrite'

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
	const options = {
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

	const answersList = {
		0: '',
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

	const [answers, changeAnswers] = useButtonOverwrite(answersList)
	const [loading, setLoading] = useState(false)

	//const [age, setAge] = useState('')

	/* 	const handleChange = (event) => {
		setAge(event.target.value)
	}
 */
	useEffect(() => {
		if (answers !== answersList) {
			setLoading(true)
		}
		console.log(answers)
	}, [answers])

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Match the Following Café Items with the Corresponding Picture:
			</ParagraphModal>

			{loading &&
				Object.keys(answers).map(
					(key, index) =>
						key !== undefined && (
							<FormControl key={key} required sx={{ width: '50%' }}>
								<InputLabel id={`select-required-${key}`}>{key}</InputLabel>
								<Select
									labelId={`select-required-label-${key}`}
									id={`select-required-${key}`}
									value={key[index]}
									label='click me!'
									onChange={(event) => changeAnswers(key, event.target.value)}
								>
									<MenuItem value=''>
										<em>None</em>
									</MenuItem>
									{Object.keys(options).map((key) => (
										<MenuItem key={key} value={options[key]}>
											{options[key]}
										</MenuItem>
									))}
								</Select>
								<Stack direction='row' sx={{ justifyContent: 'space-between' }}>
									<FormHelperText sx={{ color: Colors.blue.main }}>
										Click me!
									</FormHelperText>
									<FormHelperText sx={{ color: 'tomato' }}>
										* Required
									</FormHelperText>
								</Stack>
							</FormControl>
						),
				)}
		</Stack>
	)
}
