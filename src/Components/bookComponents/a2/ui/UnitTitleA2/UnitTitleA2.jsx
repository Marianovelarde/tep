/* 		
		# Modo de uso
		<UnitTitleA2>4. Grammar: Present Simple vs Present Continuous</UnitTitleA2>
 */

import { Typography } from '@mui/material'
import SquareContainers from '../SquareContainersA2/SquareContainersA2'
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
