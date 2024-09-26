import Box from '@mui/material/Box'
import * as React from 'react'
import { Typography } from '@mui/material'
import { useMediaQuery } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import img from '@/assets/modalMedia/A1/unit-4/page-6/exercise-14/modal-14.webp'
import audio from '@/assets/modalMedia/A1/unit-4/audios/A1_Unit_4_Modal_14.mp3'

const formId = 'a1-u4-p6-e14'
const exerciseNum = 14
const exerciseTitle = '14.- Speaking activity: introducing family'

export default function BasicModal({ exercise }) {
	// ESTO ES UN EJEMPLO
	const [open, setOpen] = React.useState(false)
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
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
				paddingY: '2rem',
			}}
		>
			<Typography
				sx={{
					fontSize: '1rem',
					fontWeight: 400,
					paddingLeft: '2rem',
					lineHeight: '1.25rem',
				}}
			>
				Practice introducing your family members to a classmate.
			</Typography>

			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: '1.5rem',
				}}
			>
				<img
					style={{
						width: isSmallScreen ? '100%' : '21.541rem', // Ajustar el ancho para pantallas pequeñas
						height: isSmallScreen ? 'auto' : '10.362rem', // Ajustar la altura automáticamente para mantener la proporción
					}}
					src={img}
					alt='introducing family'
				/>
				<audio
					style={{
						width: isSmallScreen ? '100%' : '35.75rem', // Ajustar el ancho para pantallas pequeñas
						marginTop: '1rem',
					}}
					controls
					src={audio}
				></audio>
			</Box>
		</Box>
	)
}
