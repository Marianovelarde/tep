/* eslint-disable react/no-unescaped-entities */
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { ModalStyle } from '../../../ModalStyle'
import { Stack, TextField, Typography, useMediaQuery } from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

import useInput from '../../../useInput'

const formId = 'a1-u5-p2-e8.2'
const exerciseNum = '8.2'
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
	const items = {
		1: '(Directions to the city park)',
		2: ' (Directions to a local café)',
	}

	const answersList = {
		1: '',
		2: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Stack
			spacing={2}
			gap={1}
			sx={{
				...ModalStyle.stackContainer,
				padding: '1rem',
				height: isSmallScreen ? '70vh' : 'auto',
				overflowY: 'auto',
			}}
		>
			<ParagraphModal>
				Create Simple Directions for Given Locations:
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack spacing={1} sx={{ marginTop: isSmallScreen ? '5rem' : '1rem' }}>
					<ul style={{ padding: 0 }}>
						{Object.keys(items).map((key) => (
							<li
								key={key}
								style={{
									marginBottom: '1rem',
								}}
							>
								{isSmallScreen ? (
									<Stack
										spacing={2}
										sx={{ marginBottom: '1rem', padding: '0.5rem' }}
									>
										{/* Número de oración  */}
										<Typography sx={{ fontWeight: 'bold' }}>{key}.</Typography>
										{/* Oración */}
										<Typography>{items[key]}</Typography>
										{/* Campo de respuesta  */}
										<TextField
											variant='standard'
											value={answers[key]}
											onChange={(event) =>
												changeAnswers(key, event.target.value)
											}
											fullWidth
										/>
									</Stack>
								) : (
									<div style={{ display: 'flex', alignItems: 'center' }}>
										{/* Número de oración*/}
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
										<ParagraphModal sx={{ marginRight: '0.5rem' }}>
											{items[key]}
										</ParagraphModal>
										{/* Campo de respuesta   */}
										<TextField
											variant='standard'
											value={answers[key]}
											onChange={(event) =>
												changeAnswers(key, event.target.value)
											}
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
