import * as React from 'react'
import Box from '@mui/material/Box'
import img from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-2/1.png'
import track from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-2/track.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'

const formId = 'a1-u2-p1-e2'
const exerciseNum = 2
const exerciseTitle = '2.- Speaking: conversation'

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
				alignItems: 'center',
				gap: '1.5rem',
				paddingY: '2rem',
			}}
		>
			<img
				style={{ width: '35%', align: 'center' }}
				src={img}
				alt='imgModalExcersise2'
			/>
			<AudioPlayer width='60%' archive={track} controlList='nodownload' />
			
		</Box>
	)
}
