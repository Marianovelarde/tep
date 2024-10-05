import { Box, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u1-p3-e7'
const exerciseNum = 7
const exerciseTitle = '7.- Grammar exercise:'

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
		1: "I.. From Italy.",
		2: "He.. From China.",
		3: "They.. From Germany.",
		4: "We.. Students at the University.",
		5: "She.. a teacher.",
		6: "The books.. on the table.",
		7: "You.. Mexican.",
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
	}

	//No coinciden con la Bd
	const [answers, changeAnswers] = useInput({ answersList })


	return (<Stack
		direction='column'
		sx={{maxHeight: '55vh' }}
	>
		<ParagraphModal>
			Fill in the blanks with 'am', 'is', or 'are'.
		</ParagraphModal>

		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			isScrollYNeeded={true}
		>
			<Stack>
					{Object.keys(questions).map((key) => (
						<ParagraphModal key={key}>
							<span style={ModalStyle.textBold}>{key}. </span>
							{questions[key].split('.')[0]}

							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>

							<span style={ModalStyle.textBold}>
								{questions[key].split('.')[1]}
							</span>
							{questions[key].split('.')[2]}
						</ParagraphModal>
					))}
			</Stack>
		</FormPostToDB>
	</Stack>
	)
}