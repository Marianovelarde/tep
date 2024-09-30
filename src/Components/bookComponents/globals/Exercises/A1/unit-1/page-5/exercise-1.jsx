import Box from '@mui/material/Box'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import * as React from 'react'
import { Typography } from '@mui/material'

const formId = 'a1-u1-p5-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Greetings and Introductions'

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
			sx={{ overflow: 'hidden' }}
		/>
	)
}

export function Content() {
	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
				alignItems: 'center',
				paddingTop: '1rem',
				paddingBottom: '2rem',
			}}
		>
			<Typography
				sx={{
					fontSize: '16px',
					fontWeight: 400,
					paddingLeft: '2rem',
					width: '100%',
				}}
			>
				• Listen and repeat these greetings with the correct intonation:{' '}
				<b>
					"Good morning!", "How are <br /> you?"
				</b>
			</Typography>

			<audio
				controls
				controlsList='nodownload'
				style={{ width: '35.75rem' }}
				src=''
			></audio>
		</Box>
	)
}
