import { Typography } from '@mui/material'
import SquareContainers from '../SquareContainers/SquareContainers'
import { Colors } from '@/utils/Colors'

export const UnitTitleA2 = ({ children }) => {
	return (
		<SquareContainers blue={true} width='32.3rem'>
			<Typography
				sx={{
					color: Colors.bookA2Title.contrast,
					fontSize: '1.25rem',
					fontWeight: 700,
				}}
			>
				{children}
			</Typography>
		</SquareContainers>
	)
}
