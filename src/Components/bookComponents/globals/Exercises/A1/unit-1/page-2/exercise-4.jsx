import Box from '@mui/material/Box'
import * as React from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import {
	Typography,
	useMediaQuery,
} from '@mui/material'
import img from '@/assets/modalMedia/A1/unit-1/exercise4/1.png'
import audio from '@/assets/modalMedia/A1/unit-1/exercise4/exercise4.mp3'

const formId = 'a1-u1-p2-e4'
const exerciseNum = 4
const exerciseTitle = '4.- Introduce Yourself'

export default function BasicModal({ exercise }) {
	// ESTO ES UN EJEMPLO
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
	const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))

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
				• Dialogue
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
					style={{ width: '17.125rem', height: '10.875rem' }}
					src={img}
					alt=''
				/>
				<audio
					style={isMobile ? {width:'100%'} : {width:'35.75rem'}}
					controls
					controlsList='nodownload'
					src={audio}
				></audio>
			</Box>
		</Box>
	)
}
