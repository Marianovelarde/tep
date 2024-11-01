import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { ModalStyle } from '../../../ModalStyle'
import { Stack, TextField, Typography, useMediaQuery } from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

import useInput from '../../../useInput'

const formId = 'a1-u5-p2-e4.2'
const exerciseNum = '4.2'
const exerciseTitle = '4.- Practice Exercises'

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
		1: 'There is a hospital near the park.',
		2: 'There are many hotels in the downtown area.',
		3: 'There is a cinema in my neighborhood.',
		4: 'There are three banks on this street.',
		5: 'There is a bus stop in front of my house.',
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
		<Stack
			spacing={2}
			gap={1}
			sx={{ ...ModalStyle.stackContainer, padding: isSmallScreen ? '0.5rem' : '1rem', height: isSmallScreen ? '70vh' : 'auto', overflowY: 'auto' }}
		>
			<ParagraphModal>
				Change the Following Sentences to Negative Form
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack spacing={1} sx={{ marginTop: '1rem' }}>
					<ul style={{ padding: 0 }}>
						
						{Object.keys(items).map((key) => (
							<li key={key} style={{ marginBottom: '1rem' }}>
								{isSmallScreen ? (
									<Stack spacing={1}>
										{/* Número de oración  */}
										<Typography sx={{ fontWeight: 'bold' }}>
											{key}.
										</Typography>
										{/* Oración */}
										<Typography>{items[key]}</Typography>
										{/* Campo de respuesta debajo de la oración */}
										<TextField
											variant='standard'
											value={answers[key]}
											onChange={(event) => changeAnswers(key, event.target.value)}
											fullWidth
										/>
									</Stack>
								) : (
									<div style={{ display: 'flex', alignItems: 'center' }}>
										{/* Número de oración en negrita */}
										<Typography
											sx={{
												fontWeight: 'bold',
												marginRight: '0.5rem',
												width: '1rem',
											}}
										>
											{key}.
										</Typography>
										{/* Oración */}
										<ParagraphModal sx={{ marginRight: '0.5rem' }}>{items[key]}</ParagraphModal>
										{/* Campo de respuesta alineado horizontalmente */}
										<TextField
											variant='standard'
											value={answers[key]}
											onChange={(event) => changeAnswers(key, event.target.value)}
											sx={{ flex: 0.6, marginBottom: '1rem' }}
										/>
									</div>
								)}
							</li>
						))}
					</ul>
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}
