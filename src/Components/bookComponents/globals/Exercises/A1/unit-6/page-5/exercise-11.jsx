import { useState } from 'react'
import { Stack, TextField, useMediaQuery } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '/modals/unit-6/Unit-6-A1-Track-13.mp3'

const formId = 'a1-u6-p5-e11'
const exerciseNum = 11
const exerciseTitle = '13.- Listening Exercise: A typical day'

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
	const items = {
		1: 'What time does the speaker usually wake up? ',
		2: 'Where does the speaker work? ',
		3: 'What does the speaker often do after work? ',
		4: "What is the speaker's usual bedtime?",
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	// Adjust image size for small screens
	const imageSize = isSmallScreen
		? { width: '6rem', height: '5rem' }
		: { width: '15rem', height: '10rem' }

	return (
		<Stack
			spacing={2}
			sx={{ overflowY: 'auto', maxHeight: isSmallScreen ? '90vh' : '100%' }}
		>
			<ParagraphModal>
				Listen to a daily schedule and note key activities
			</ParagraphModal>

			<Stack direction='row' spacing={2} sx={{ justifyContent: 'center' }}>
				<img src='/modals/unit-6/cereal.png' alt='cereal' style={imageSize} />
				<img src='/modals/unit-6/yoga.png' alt='yoga' style={imageSize} />
				<img src='/modals/unit-6/pasta.png' alt='pasta' style={imageSize} />
			</Stack>

			<AudioPlayer archive={audio} />

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack spacing={2} sx={{ marginTop: '1rem' }}>
					<ul style={{ padding: 0 }}>
						{Object.keys(items).map((key) => (
							<li
								key={key}
								style={{
									display: 'flex',
									flexDirection: isSmallScreen ? 'column' : 'row',
									alignItems: isSmallScreen ? 'flex-start' : 'center',
									fontSize: isSmallScreen ? '0.7rem' : '1rem',
									padding: '0.5rem',
								}}
							>
								<strong style={{ marginRight: '0.5rem' }}>{key}.</strong>
								<span style={{ marginRight: isSmallScreen ? 0 : '0.5rem' }}>
									{items[key]}
								</span>
								<TextField
									variant='standard'
									value={answers[key]}
									onChange={(event) => changeAnswers(key, event.target.value)}
									sx={{
										marginLeft: isSmallScreen ? 0 : '0.5rem',
										width: isSmallScreen ? '100%' : '50%',
									}}
								/>
							</li>
						))}
					</ul>
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}
