import Box from '@mui/material/Box'
import { useState } from 'react'
//Falta la imagen correspondiente desde assets
import modalImg2 from '@/assets/modalMedia/A1/unit-4/page-1/exercise-2/modal-2.webp'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audioModal from '@/assets/modalMedia/A1/unit-4/audios/A1_Unit_4_Modal_2.mp3'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u4-p1-e2'
const exerciseNum = 2
const exerciseTitle = '2.- Speaking: Tell me about your family'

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
		sx={{
			...ModalStyle.boxContainer,
			display: 'flex',
			flexDirection: 'column', 
			alignItems: 'center', 
			justifyContent: 'center', 
			textAlign: 'center', 
		}}
			>
			<img src={modalImg2} alt='modalImg2' style={{width:'18rem',height:'17rem'}}/>
			<AudioPlayer archive={audioModal} />
		</Box>
	)
}
