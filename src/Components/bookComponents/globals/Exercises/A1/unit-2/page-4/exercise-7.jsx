import Box from '@mui/material/Box'
import { Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u4-p4-e7'
const exerciseNum = 7
const exerciseTitle = '7.- Writing exercise'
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
	const questions = [1, 2, 3, 4, 5]

	const answersList = { 1: '', 2: '', 3: '', 4: '', 5: '' }

	const [answer, changeAnswer] = useInput({ answersList })

	return (
		<Box sx={ModalStyle.stackContainerScroll}>

			<Typography sx={{fontWeight:400, fontSize:'16px'}}>
				Look around the classroom and write down five objects you see.
			</Typography>

			<FormPostToDB
				formId={formId}
				objectAnswers={{answer}}
				exerciseNum={exerciseNum}
			>
				<Stack direction='column' gap={'1rem'} alignItems={'center'}>
					{questions.map((key) => (
						<Stack key={key} direction='row' width={'100%'}>
							<TextField
								fullWidth
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0.5rem' }}
								onChange={(event) => changeAnswer(key, event.target.value)}
							/>
						</Stack>
					))}
				</Stack>
			</FormPostToDB>
		</Box>
	)
}
