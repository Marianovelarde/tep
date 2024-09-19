import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import modalImg2 from '@/assets/modalMedia/A1/unit-3/page-1/modal_2.jpg'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audioModal from '@/assets/modalMedia/A1/unit-3/audio/A1_Unit_3_Modal_2.mp3'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u3-p1-e2'
const exerciseNum = 2
const exerciseTitle = '2.- Speaking: What do you have for breakfast ?'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
		{/* Mismo que el anterior */}
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				{/* <ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'2.- Speaking: What do you have for breakfast ?'}
				/> */}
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
			</Modal>
		</>
	)
}

export function Content() {
	return (
		<Box
			sx={ModalStyle.boxContainer}
		>

			{/* Aca no es necesario, no se envia ninguna respuesta */}
			<FormPostToDB
			formId={formId}
			exerciseNum={exerciseNum}
			/>
			<img src={modalImg2} alt='modalImg2' />
			<AudioPlayer archive={audioModal} />
		</Box>
	)
}
