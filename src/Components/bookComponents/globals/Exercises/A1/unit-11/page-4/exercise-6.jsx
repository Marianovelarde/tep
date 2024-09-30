import { Stack, TextField } from '@mui/material'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalStyle from '../../../ModalStyle'
import useInput from '../../../useInput'

const formId = 'a1-u11-p4-e6'
const exerciseNum = 6
const exerciseTitle = '6.- Grammar focus'
export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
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
		</>
	)
}

export function Content() {
	const questions = {
		1: "speak/can/i/English.",
		2: "we/the/can't/park/in/play.",
		3: "can/drive/she/a/car.",
		4: "can't/i/early/up/wake.",
		5: "you/can/tonight/come/over.",
		6: "they/in/can't/the/library/talk.",
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })

	return (
		<Stack
			direction='column'
		>
			<ParagraphModal>
				Rearrange the words to form correct sentences using 'cant' or 'can't'
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack display='flex'flexDirection='column' sx={{marginTop: '1rem',gap: '1rem',alignItems: 'center'}}>
					{Object.keys(questions).map((key) => (
						<Stack key={key} direction='row' alignItems={'center'} justifyContent={'space-between'} sx={{width: '100%'}}>
						<ParagraphModal >
							<span style={ModalStyle.textBold}>{key}. </span>
							{questions[key].split('.')[0]}
						</ParagraphModal>
							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .1rem', width: '300px' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
						</Stack>
					))}
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}