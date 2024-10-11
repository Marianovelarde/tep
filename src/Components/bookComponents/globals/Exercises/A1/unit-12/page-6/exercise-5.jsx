import * as React from 'react'
import { useState } from 'react'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import { Typography, Radio, FormControlLabel, RadioGroup } from '@mui/material'
import exerciseImage from '@/assets/modalMedia/A1/unit-12/exercise5-unit-12.png'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { useMediaQuery } from '@mui/material'

const formId = 'a1-u12-p6-e5'
const exerciseNum = 5
const exerciseTitle = '5.- Word power'

const options = [
	{ value: 'A', label: 'A) 6:00' },
	{ value: 'B', label: 'B) 6:30' },
	{ value: 'C', label: 'C) At the end of the movie' },
]

// Componente principal del Modal
export default function BasicModal({ exercise }) {
	const [open, setOpen] = React.useState(false)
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

// Componente para el contenido del modal
export function Content() {
	const [selectedAnswer, setSelectedAnswer] = useState('')
	const [answers, setAnswers] = useState({})
	const isSmallScreen = useMediaQuery('(max-width:900px)')

	const handleRadioChange = (event) => {
		const selectedOption = options.find(
			(option) => option.value === event.target.value,
		)
		if (selectedOption) {
			const fullAnswer = selectedOption.label
			setSelectedAnswer(selectedOption.value)
			setAnswers({ answer: fullAnswer })
		}
	}

	return (
		<Box
			sx={{
				padding: '2rem',
			}}
		>
			<Grid
				container
				spacing={2}
				direction={isSmallScreen ? 'column' : 'row'}
				alignItems='center'
			>
				{/* Columna de la izquierda (Pregunta y Respuestas) */}
				<Grid item xs={12} md={6}>
					<Typography
						sx={{
							fontSize: '16px',
							fontWeight: 400,
							textAlign: isSmallScreen ? 'center' : 'left',
						}}
					>
						<b>What time should Sam and Mia meet?</b>
					</Typography>
					<FormPostToDB
						formId={formId}
						objectAnswers={answers}
						exerciseNum={exerciseNum}
					>
						<RadioGroup
							value={selectedAnswer}
							onChange={handleRadioChange}
							sx={{
								mt: '1rem',
								display: 'flex',
								flexDirection: 'column',
								justifyContent: 'center',
								alignItems: isSmallScreen ? 'center' : 'start',
								mr: isSmallScreen ? '2rem' : 'auto',
								gap: '1.2rem',
							}}
						>
							{options.map((option, index) => (
								<FormControlLabel
									key={index}
									value={option.value}
									control={<Radio />}
									label={option.label}
									sx={{
										textAlign: isSmallScreen ? 'center' : 'left',
										wordBreak: 'break-word',
									}}
								/>
							))}
						</RadioGroup>
					</FormPostToDB>
				</Grid>

				{/* Columna de la derecha (Imagen) */}
				<Grid
					item
					xs={12}
					md={6}
					sx={{
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					<img
						style={{ width: '80%', height: '13rem' }}
						src={exerciseImage}
						alt='exercise-5c'
					/>
				</Grid>
			</Grid>
		</Box>
	)
}
