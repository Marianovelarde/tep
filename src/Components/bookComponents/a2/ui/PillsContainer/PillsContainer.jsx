/* 
        # Modo de uso
        <PillsContainer label="texto de prueba" />
 */
import { Chip } from '@mui/material'
import { Colors } from '@/utils/Colors'

export default function PillsContainer({label}) {
	return (
		<Chip
			label={label}
			sx={{
				color: Colors.bookA2Pill.text,
				backgroundColor: Colors.bookA2Pill.bg,
				fontSize: '0.8rem',
				fontWeight: 600,
				paddingX: '1rem',
			}}
		/>
	)
}
