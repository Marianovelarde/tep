import Box from '@mui/material/Box'
import { useState } from 'react'
import modalImg2 from '@/assets/modalMedia/A1/unit-3/page-1/modal_2.jpg'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audioModal from '@/assets/modalMedia/A1/unit-3/audio/A1_Unit_3_Modal_2.mp3'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u3-p1-e2'
const exerciseNum = 2
const exerciseTitle = '2.- Speaking: What do you have for breakfast ?'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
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
	return (
		<Box
			sx={ModalStyle.boxContainer}
		>
			<img src={modalImg2} alt='modalImg2'  />
			<AudioPlayer archive={audioModal} controlList='nodownload' />
		</Box>
	)
}
