/* eslint-disable react/no-unescaped-entities */
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { Stack, Box, TextField, useMediaQuery, Typography } from '@mui/material'
import useInput from '../../../useInput'

const formId = 'a1-u5-p3-e7'
const exerciseNum = 7
const exerciseTitle = '7.- Writing Exercise: My neighborhood'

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
	const answersList = { studentAnswer: '' }
	const [answers, changeAnswers] = useInput({ answersList })

	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Stack>
			<ParagraphModal>
				Describe where you live: think about the place where you live, what
				makes it special?{' '}
			</ParagraphModal>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					marginTop: isSmallScreen ? '0.5rem' : '1.3rem',
				}}
			>
				<ParagraphModal>
					Write a short description talking about the most representative places
					in your town or neighborhood: "In my neighborhood, there is a ..."
				</ParagraphModal>
				<Typography
					sx={{ fontSize: '1rem', paddingLeft: '2rem', lineHeight: '1.25rem' }}
				>
					Ask About and Say Where Places Are: giving directions
				</Typography>
			</Box>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack
					sx={{
						width: '90%',
						margin: '0 auto',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					<TextField
						multiline
						rows={4}
						variant='outlined'
						sx={{
							marginTop: '2rem',
							width: '100%',
						}}
						value={answers.studentAnswer}
						onChange={(event) =>
							changeAnswers('studentAnswer', event.target.value)
						}
					/>
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}
