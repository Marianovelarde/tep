import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import img1 from '@/assets/modalMedia/A1/unit-9/page-1/modal_1.png'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import useInput from '../../../useInput'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u9-p1-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Speak up!'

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
		1: "What is the means of transportation that you use the most?.",
		2: "How do you go home?."
	}
	const answersList = {
		1: '',
		2: ''
	}
	const [answers, changeAnswers] = useInput({ answersList })

	return (
		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			isScrollYNeeded={true}
		>
			<ParagraphModal>
				Get in pairs and identify as many means of transportation as possible!
			</ParagraphModal>
			<Box
				component='img'
				sx={{
					width: '100%',
					ml: '10%',
					height: { xs: 'auto', sm: '350px' },
					marginX: 'auto',
				}}
				alt='image'
				src={img1}
			/>

			<Stack
				sx={{
					marginTop: '1rem',
					gap: '1rem',
				}}
			>
				{Object.keys(questions).map((key) => (

					<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
						<span style={{ fontWeight: 800, width: '100%' }} />
						{questions[key].split('.')[0]}

						<TextField
							id={`standard-basic-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem', width: { xs: '100%', sm: '50%' } }}
							onChange={(event) => changeAnswers(key, event.target.value)}
						/>
					</Box>
				))}
			</Stack>
		</FormPostToDB>
	)
}
