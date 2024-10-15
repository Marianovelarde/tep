import { Stack, TextField, useMediaQuery } from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u7-p2-e4'
const exerciseNum = 4
const exerciseTitle =
	'4.- Complete the sentence with the correct word in parenthesis. Then practice with a partner'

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
		1: '"Can I try on-(this/those)- pair of jeans?"',
		2: '"-(this/those)- scarf looks beautiful. How much does it cost?"',
		3: '"Do you like-(this/that)- shirt I’m wearing?"',
		4: '"I would like to buy-(these/those)- shoes in the window"',
		5: '"-(this/that)- jacket is too expensive for me"',
		6: '"Are-(these/those)- sockets on sale?"',
		7: '"-(this/that)- dress is perfect for the party"',
		8: '"Can you show me-(this/those)- hat in another color?"',
		9: '"I prefer- (this/those)- gloves to keep warm in winter"',
		10: '"-(this/that)- tie matches your suit perfectly"',
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
		8: '',
		9: '',
		10: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Stack direction='column'>
			

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack
					sx={{
						marginTop: '1rem',
						gap: '1rem',
						height: isSmallScreen ? '70vh' : 'auto',
						overflowY: 'auto',
					}}
				>
					{Object.keys(questions).map((key) => (
						<ParagraphModal key={key}>
							<span style={ModalStyle.textBold}>{key}. </span>
							{questions[key].split('-')[0]}

							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>

							<span style={ModalStyle.textBold}>
								{questions[key].split('-')[1]}
							</span>
							{questions[key].split('-')[2]}
						</ParagraphModal>
					))}
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}
