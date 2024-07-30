/* 
        # Modo de uso
        <Paragraph bold={true} accent={true}> Texto de prueba </Paragraph>
 */

import { Colors } from '@/utils/Colors'
import { Typography } from '@mui/material'

export default function Paragraph({
	children,
	bold = false,
	white = false,
	accent = false,
}) {
	let color = Colors.bookA2Paragraph.main
	if (white) { color = Colors.bookA2Paragraph.contrast }
	if (accent) { color = Colors.bookA2Paragraph.accent }
	
    return (
		<Typography
			variant='p'
			sx={{
				color: color,
				fontWeight: bold && 600,
				margin: '0.5rem',
				display: 'block',
			}}
		>
			{children}
		</Typography>
	)
}
