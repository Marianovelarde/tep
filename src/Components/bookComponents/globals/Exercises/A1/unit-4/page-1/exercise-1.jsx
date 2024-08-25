import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Stack } from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import ExerciseAlphabetSoup from './ExerciseAlphabetSoup'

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
					exerciseTitle={'1.- Vocabul ary: Action verbs'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	/* // control
	useEffect(() => {
		console.log(console.log(answers))
	}, [answers]) */

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			
				<ParagraphModal>
					Look at the words:
					<span style={{ ...ModalStyle.textBold, marginLeft: '.5rem' }}>
						run, jump, play, read, write, climb, sing, dance, draw, cook
					</span>
				</ParagraphModal>

				<ExerciseAlphabetSoup />
			
		</Stack>
	)
}
