/* eslint-disable react/no-unescaped-entities */
import { Box, Stack, TextField} from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'


const formId = 'a1-u2-p2-e3.2'
const exerciseNum = '3.2'
const exerciseTitle = '3.2.- Grammar Focus: it’s/it’s not'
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
		1: "it is a cloudy day.",
		2: "it is my jacket.",
	}

	const answersList = {
		1: '',
		2: '',
	}
	// No coinciden con la bd, hay que modificar la logica //
	const [answers, changeAnswers] = useInput({ answersList })


	return (<Stack
		sx={{maxHeight: '55vh' }}
	>
		<ParagraphModal>
			Rewrite the sentences using it's not':
		</ParagraphModal>

		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			isScrollYNeeded={true}
		>
			<Box sx={{ display: 'flex', direction:'row' }} >
					{Object.keys(questions).map((key) => (
						<ParagraphModal key={key} >
							<span style={{ margin: '1rem', textAlign: 'center'}} sx={{ dispaly:'flex',direction: 'column' }}>{key}. </span>
							{questions[key].split('.')[0] }
							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='large'
								sx={{ padding: '.5rem', textAlign: 'center'}}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
						</ParagraphModal>
					))}
			</Box>
		</FormPostToDB>
	</Stack>
	)
}