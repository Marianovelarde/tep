import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import Modal from '@mui/material/Modal'

export default function ModalContainer({
	open,
	handleClick,
	handleClose,
	exercise,
	exerciseTitle,
	Content,
	formId,
	exerciseNum,
}) {
	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal open={open} onClose={handleClose}>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={exerciseTitle}
					formId={formId}
					exerciseNum={exerciseNum}
				/>
			</Modal>
		</>
	)
}
