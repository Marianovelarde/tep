import { ListItemIcon, ListItemText, MenuItem } from '@mui/material'
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty'

export default function LoadingExercise() {
	return (
		<MenuItem>
			<ListItemIcon>
				<HourglassEmptyIcon fontSize='small' color='info' />
			</ListItemIcon>
			<ListItemText>Loading...</ListItemText>
		</MenuItem>
	)
}
