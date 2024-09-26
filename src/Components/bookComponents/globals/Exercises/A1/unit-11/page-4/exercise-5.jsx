import Box from '@mui/material/Box'
import { Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalStyle from '../../../ModalStyle'
import useInput from '../../../useInput'

const formId = 'a1-u11-p4-e5'
const exerciseNum = 5
const exerciseTitle = '5.- Practice exercises'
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
		1: "The book was .long, so I couldn't finish it in one day.",
		2: "This coffee is .strong for my taste.",
		3: "They were .pleased with the results of the test.",
		4: "The room is .small for such a large meeting.",
		5: "She speaks English .well for a beginner.",
		6: " It was .cold outside, so they decided to stay in."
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

	return (<Stack
			direction='column'
		>
			<ParagraphModal>
			Complete the sentences usign the correct adverb of degree from the table above.
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack display='flex'
					flexDirection='row'
					sx={{
						marginTop: '1rem',
						gap: '1rem',
						alignItems: 'flex-start'
					}}>
				<Stack flexDirection='column'>
					{Object.keys(questions).map((key) => (
						<ParagraphModal key={key}>
							<span style={ModalStyle.textBold}>{key}. </span>
							{questions[key].split('.')[0]}

							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .1rem', width: '3rem' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
							{questions[key].split('.')[1]}
						</ParagraphModal>
					))}
				</Stack>
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}