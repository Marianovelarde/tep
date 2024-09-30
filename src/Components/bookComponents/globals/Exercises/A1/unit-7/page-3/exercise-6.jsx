
import {
	
	Stack,
	Box,
	ListItem,
	List,
} from '@mui/material'

import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import useButtonOverwrite from '../../../useButtonOverwrite'
import ExerciseButtonSelect from './ExerciseButtonSelect'
import SendExerciseService from '../../../utils/SendExerciseService'
import { useParams } from 'react-router-dom'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u7-p3-e6'
const exerciseNum = 6
const exerciseTitle ='6.- Label the vocabulary words related to shopping and fashion with the corresponding images '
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
