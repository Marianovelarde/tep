import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText } from '@mui/material'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import modalImg2 from '@/assets/modalMedia/A1/unit-3/page-1/modal_2.jpg'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audioModal from '@/assets/modalMedia/A1/unit-3/audio/A1_Unit_3_Modal_2.mp3'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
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
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'1.- Vocabulary exercise: match food with quantities'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
				paddingTop: '2rem',
				paddingBottom: {
					xs: 0,
					sm:"2rem"
				},
				width: '75%',
				margin: 'auto',
			}}
		>
			<ParagraphModal> 4 B</ParagraphModal>
		</Box>
	)
}
