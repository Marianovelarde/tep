/* 
        # Modo de uso
        <SquareContainers orange={true} height={200} width={300}>
            ...
        </SquareContainers>
 */

import { Colors } from '@/utils/Colors'
import { Box } from '@mui/material'

export default function SquareContainers({
	children,
	orange = false,
	cyan = false,
	lightCyan = false,
	blue = false,
	lightBlue = false,
	height,
	width,
}) {
	let color =
		(orange && Colors.bookA2Square.orange) ||
		(cyan && Colors.bookA2Square.cyan) ||
		(lightCyan && Colors.bookA2Square.lightCyan) ||
		(blue && Colors.bookA2Square.blue) ||
		(lightBlue && Colors.bookA2Square.lightBlue)

	return (
		<Box
			sx={{
				borderRadius: 8,
				backgroundColor: color,
				height: height,
				width: width,
				display: 'flex',
			}}
		>
			{children}
		</Box>
	)
}
