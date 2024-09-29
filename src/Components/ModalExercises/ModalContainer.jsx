import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import QuizIcon from '@mui/icons-material/Quiz'
import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import { useMediaQuery } from '@mui/material'
import Modal from '@mui/material/Modal'
import ParagraphModal from '../bookComponents/globals/ParagraphModal'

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
	const isMobile = useMediaQuery('(max-width:600px)')
	return (
		<>
			<MenuItem
				onClick={handleClick}
				style={{
					whiteSpace: isMobile ? 'wrap' : 'nowrap',
					overflow: 'hidden',
					display: 'flex',
				}}
			>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>
					<ParagraphModal
						bold={true}
						style={{
							whiteSpace: isMobile ? 'wrap' : 'nowrap',
							overflow: 'hidden',
						}}
					>
						{exercise.title}
					</ParagraphModal>
				</ListItemText>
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
