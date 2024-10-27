import { useState } from 'react'
import { Typography, Stack, Box, TextField, useMediaQuery } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import mapImage from '/modals/unit-5/map-10.png'

const formId = 'a1-u5-p4-e10'
const exerciseNum = 10
const exerciseTitle = '10.- Reading Activity: Map reading'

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
	const items = [
		'Where is the post office?',
		'Is there a bank on first avenue?',
		'Where is the café?',
		'How can I get to the library?',
	]

	const [answers, setAnswers] = useState({
		1: '',
		2: '',
		3: '',
	})

	const handleChange = (event, index) => {
		const value = event.target.value
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[index]: value,
		}))
	}
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Stack
			spacing={2}
			sx={{
				padding: '0 60px 30px 60px',
				maxHeight: 'calc(100vh - 300px)',
				overflowY: 'auto',
			}}
		>
			<ParagraphModal>Follow directions on a map and answer:</ParagraphModal>
			<Box
				sx={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
				}}
			>
				<Box
					component='img'
					src={mapImage}
					alt='Map'
					sx={{
						width: isSmallScreen ? '100%' : '55%',
						height: isSmallScreen ? '13rem' : '15rem',
					}}
				/>
			</Box>

			{/* Formulario para las preguntas y respuestas */}
			<FormPostToDB
				isScrollYNeeded={false}
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<form>
					<Stack spacing={4}>
						{items.map((item, index) => (
							<Box key={index}>
								<Typography>
									<strong>{index + 1}.</strong> {item}
								</Typography>
								<TextField
									fullWidth
									variant='standard'
									value={answers[index] || ''}
									onChange={(event) => handleChange(event, index)}
								/>
							</Box>
						))}
					</Stack>
				</form>
			</FormPostToDB>
		</Stack>
	)
}
