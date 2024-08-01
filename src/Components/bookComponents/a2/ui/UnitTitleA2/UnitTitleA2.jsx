/* 		
		# Modo de uso
		<UnitTitleA2>4. Grammar: Present Simple vs Present Continuous</UnitTitleA2>
 */

import { Typography } from '@mui/material'
import SquareContainers from '../SquareContainersA2/SquareContainersA2'
import { Colors } from '@/utils/Colors'

export const UnitTitleA2 = ({ children, width = '100%', padding }) => {
	return (
		<SquareContainers blue={true} width={width} padding={padding}>
			<Typography
				sx={{
					color: Colors.bookA2Title.contrast,
					fontWeight: 700,
					fontSize: {
						xs: 14,
						sm: '1.25rem'
					},
				}}
			>
				{children}
			</Typography>
		</SquareContainers>
	)
}
