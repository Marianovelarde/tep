import { useState } from 'react'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '/modals/unit-6/Unit-6-A1-Track-12.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { ModalStyle } from '../../../ModalStyle'
import { Stack, TextField, useMediaQuery } from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

import useInput from '../../../useInput'

const formId = 'a1-u6-p4-e7'
const exerciseNum = 7
const exerciseTitle = '9.- Listening Exercise: Job routines'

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
		1: 'Speaker 1',
		2: 'Speaker 2',
		3: 'Speaker 3',
		4: 'Speaker 4',
		5: 'Speaker 5',
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Stack spacing={2} gap={1} sx={{...ModalStyle.stackContainer, padding: '1rem'}}>
			<ParagraphModal>
				Listen to descriptions of jobs and identify the job title.
			</ParagraphModal>
			
				<AudioPlayer archive={audio} />
		

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack spacing={1} sx={{ marginTop: '1rem' }}>
					<ul style={{ padding: 0 }}>
						{Object.keys(items).map((key) => (
							<li key={key} style={{ display: 'flex', alignItems: 'center' }}>
								<strong style={{ marginRight: '0.5rem' }}>{items[key]}:</strong>
								<TextField
									variant='standard'
									value={answers[key]}
									onChange={(event) => changeAnswers(key, event.target.value)}
									sx={{ flex: isSmallScreen ? 0.8 : 0.3, marginBottom: '1rem' }} 
								/>
							</li>
						))}
					</ul>
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}
