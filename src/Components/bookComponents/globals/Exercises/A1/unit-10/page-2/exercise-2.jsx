import Box from '@mui/material/Box'
import * as React from 'react'
import { Typography, TextField } from '@mui/material'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u10-p2-e2'
const exerciseNum = 2
const exerciseTitle = '3.- Fill in the blanks activity'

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

export function Content() {
	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}

	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
				paddingTop: '1rem',
				paddingBottom: '2rem',
				alignItems: 'center',
				maxWidth: '90vw',
				maxHeight: '60vh',
				overflowY: 'auto',
			}}
		>
			{/* Título del ejercicio */}
			<Typography
				sx={{
					fontSize: '13px',
					fontWeight: '400',
					width: '75%',
				}}
			>
				Fill in the blanks with the appropriate words from the word bank
			</Typography>

			{/* Lista de palabras */}
			<Typography
				sx={{
					fontSize: '14px',
					fontWeight: '400',
				}}
			>
				<b>
					{' '}
					1. Apartment | 2. Sofa | 3. Coffee Table | 4. Window | 5. Living Room
					| 6. Bed <br />
					7. Bedroom | 8. Next to | 9. Wardrobe | 10. Under
				</b>
			</Typography>

			{/* Preguntas con espacios en blanco */}
			<Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<b>1.</b> I have a cozy{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					with a great view of the city.
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<b>2.</b> In the{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>
					, there's a comfortable{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					where I like to read.
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<b>3.</b> I put my magazines on the{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					sofa.
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<b>4.</b> My{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					has a large{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					that lets in plenty of sunlight.
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<b>5.</b> I placed my new{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					the bedside table in my{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>
					.
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<b>6.</b> There is a spacious{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					for clothes{' '}
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '120px', fontWeight: 400 }}
					/>{' '}
					my bed.
				</Typography>
			</Box>
		</Box>
	)
}
