/* 
        # Modo de uso
		
        Ej. parrafo azul en negrita
        <ParagraphA2 bold={true} accent={true} align='center'> Texto de prueba centrado </ParagraphA2>
 */

import { Colors } from '@/utils/Colors'
import { Typography } from '@mui/material'

export default function ParagraphA2({
	children,
	bold = false,
	white = false,
	accent = false,
	margin = '0.5rem',
	align = 'left'
}) {
	let color = Colors.bookA2Paragraph.main
	if (white) {
		color = Colors.bookA2Paragraph.contrast
	}
	if (accent) {
		color = Colors.bookA2Paragraph.accent
	}

	return (
		<Typography
			sx={{
				fontSize: '0.8rem',
				color: color,
				fontWeight: bold && 600,
				margin: margin,
				textAlign: align
			}}
		>
			{children}
		</Typography>
	)
}
