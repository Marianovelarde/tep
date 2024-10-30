import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Stack, TextField } from '@mui/material'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import useInput from '../../../useInput'

const formId = 'a1-u5-p4-e8.1'
const exerciseNum = '8.1'
const exerciseTitle = '8.- Ask About and Say Where Places Are: giving directions'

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

const Content = () => {
	const answersList = {
		1: '', 
		2: '',
	}

	const [answers, changeAnswers] = useInput({answersList })

	return (
		<Stack spacing={2} >
			<ParagraphModal>Answer the Direction Questions:</ParagraphModal>
			<FormPostToDB formId={formId} objectAnswers={answers} exerciseNum={exerciseNum}>
				{/* Pregunta 1 */}
				<Stack spacing={2}>
					<ParagraphModal>
						<strong>1.</strong> How can I get to the train station? <br />
						Response:
					</ParagraphModal>
					<TextField
						variant="outlined"
						multiline
						rows={4}
						fullWidth
						value={answers[1]} // Para la clave 1
						onChange={(event) => changeAnswers(1, event.target.value)} 
					/>
				</Stack>

				{/* Pregunta 2 */}
				<Stack spacing={2}>
					<ParagraphModal>
						<strong>2.</strong> Where is the nearest restroom? <br />
						Response:
					</ParagraphModal>
					<TextField
						variant="outlined"
						multiline
						rows={4}
						fullWidth
						value={answers[2]} 
						onChange={(event) => changeAnswers(2, event.target.value)} 
					/>
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}
