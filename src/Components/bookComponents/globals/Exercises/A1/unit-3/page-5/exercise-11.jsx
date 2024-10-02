import { Stack, List, ListItem } from '@mui/material'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import useButtonOverwrite from '../../../useButtonOverwrite'
import ExerciseButtonSelect from './ExerciseButtonSelect'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p5-e11'
const exerciseNum = 11
const exerciseTitle = '1.- At the cafe'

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

	const [answers, changeAnswers] = useButtonOverwrite(answersList)

	useEffect(() => {
		console.log(answers)
	}, [answers])

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Match the Following Cafe Items with the Corresponding Picture:
			</ParagraphModal>

			<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}>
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
			</FormPostToDB>
		</Stack>
	)
}
