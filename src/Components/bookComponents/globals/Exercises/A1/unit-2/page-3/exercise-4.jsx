import { Stack, TextField } from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u2-p2-e4'
const exerciseNum = '4'
const exerciseTitle = '4.- Replace the Nouns with the Correct Personal Pronouns'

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
	const questions = {
		1: '(John)-is from Canada.',
		2: '(Mary and John)-are at the park.',
		3: '(Lisa)-has a book.',
		4: '(The dog)-is big.',
		5: '(My parents)-are nice.',
		6: '(Tom and I)-are friends.',
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
	}
	// No coinciden con la bd, hay que modificar la logica //
	const [answers, changeAnswers] = useInput({ answersList })

	return (
		<Stack direction='column' sx={{ maxHeight: '55vh' }}>
			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
				isScrollYNeeded={true}
			>
				<Stack sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
					{Object.keys(questions).map((key) => (
						<ParagraphModal
							key={key}
							sx={{ direction: 'row', flexWrap: 'wrap' }}
						>
							<span style={{ marginRight: '.5rem' }}>{key}. </span>
							<strong>{questions[key].split('-')[0]}</strong>

							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem', width: '11rem', alignItems: 'center' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
							{questions[key].split('-')[1]}
						</ParagraphModal>
					))}
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}
