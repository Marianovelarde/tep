/* 
        # Modo de uso
        <SquareContainersA2 orange={true} height={200} width={300}>
            ...
        </SquareContainersA2>
 */

import { Colors } from '@/utils/Colors'
import { Box } from '@mui/material'

export default function SquareContainersA2({
	children,
	orange = false,
	cyan = false,
	lightCyan = false,
	blue = false,
	lightBlue = false,
	white = false,
	height = 'auto',
	width = 'auto',
	padding = '.5rem 1rem'
}) {
	let color =
		(blue && Colors.bookA2Square.blue) ||
		(lightBlue && Colors.bookA2Square.lightBlue) ||
		(cyan && Colors.bookA2Square.cyan) ||
		(lightCyan && Colors.bookA2Square.lightCyan) ||
		(orange && Colors.bookA2Square.orange) ||
		(white && Colors.bookA2Square.white.bg)
// padding white '0.15rem 0.4rem'
	return (
		<Box
			sx={{
				borderRadius: 2,
				backgroundColor: color,
				height: height,
				width: width,
				display: 'flex',
				border: white ? `solid 1px ${Colors.bookA2Square.white.border}` : 0,
				padding: {
					xs: '5px 5px 5px 15px',
					sm: padding
				}
			}}
		>
			{children}
		</Box>
	)
}
