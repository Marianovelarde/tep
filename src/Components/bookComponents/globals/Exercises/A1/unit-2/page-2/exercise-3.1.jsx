/* eslint-disable react/no-unescaped-entities */
import { Stack, TextField } from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u2-p2-e3.1'
const exerciseNum = '3.1'
const exerciseTitle = '3.1.- Grammar Focus: it’s/it’s not'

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
			sx={{ overflow: 'hidden' }}
		/>
	)
}

export function Content() {
	const questions = {
		1: ".a big city, It's small",
		2: ".a book,It's a notebook",
		3: ".a big house",
		4: ".your dog",
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: ''
	}
	// No coinciden con la bd, hay que modificar la logica //
	const [answers, changeAnswers] = useInput({ answersList })


	return (<Stack
		direction='column'
		sx={{maxHeight: '55vh' }}
	>
		<ParagraphModal>
			Fill in the blanks with 'it's' or 'it's not':
		</ParagraphModal>

		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			isScrollYNeeded={true}
		>
			<Stack sx={{ display: 'flex', flexDirection:'column',gap: '1rem' }}>
					{Object.keys(questions).map((key) => (
						<ParagraphModal key={key} sx={{ direction: 'row', flexWrap: 'wrap' }}>
							<span style={{ marginRight: '.5rem' }}>{key}. </span>
							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem', width: '11rem', alignItems: 'center' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
							{questions[key].split('.')[1]}

						</ParagraphModal>
					))}
			</Stack>
		</FormPostToDB>
	</Stack>
	)
}