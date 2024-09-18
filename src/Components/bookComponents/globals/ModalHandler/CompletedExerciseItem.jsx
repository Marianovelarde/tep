import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import DoneAllIcon from '@mui/icons-material/DoneAll'

export default function CompletedExercise({ title }) {
	return (
		<MenuItem>
			<ListItemIcon>
				<DoneAllIcon fontSize='small' color='success' />
			</ListItemIcon>
			<ListItemText>{title}</ListItemText>
		</MenuItem>
	)
}
