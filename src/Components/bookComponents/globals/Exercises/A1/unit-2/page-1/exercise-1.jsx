import { Box, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { Padding } from '@mui/icons-material'

const formId = 'a1-u2-p1-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Vocabulary exercise'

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
		1: "YHAPP.",
		2: "LASML.",
		3: "LOD.",
		4: "DAS.",
		5: "WEN.",
		6: "GIB.",
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
	}

	//No coinciden con la Bd
	const [answers, changeAnswers] = useInput({ answersList })


	return (<Stack
		direction='column'
		sx={{maxHeight: '55vh' }}
	>
		<ParagraphModal>
			Unscramble the letters to form common adjectives.
		</ParagraphModal>

		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			isScrollYNeeded={true}
		>
			<Stack sx={{ display: 'flex', flexDirection:'row', flexWrap: 'wrap', justifyContent:'space-between' }}>
					{Object.keys(questions).map((key) => (
						<ParagraphModal key={key} sx={{ direction: 'row', flexWrap: 'wrap' }}>
							<span style={{ marginRight: '.5rem' }}>{key}. </span>
							{questions[key].split('.')[0]}

							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem', width: '11rem', alignItems: 'center' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
						</ParagraphModal>
					))}
			</Stack>
		</FormPostToDB>
	</Stack>
	)
}