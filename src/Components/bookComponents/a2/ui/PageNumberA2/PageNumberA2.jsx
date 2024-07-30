/*
        # Modo de uso
        <PageNumberA2> 12 </PageNumberA2>
 */

import { Colors } from '@/utils/Colors'
import { Typography } from '@mui/material'

export default function PageNumberA2({ children }) {
	return (
		<Typography
			variant='p'
			sx={{
				color: Colors.bookA2Paragraph.main,
				fontWeight: 600,
				textAlign: 'center',
				letterSpacing: '0.1rem',
				display: 'block',
				margin: '1rem auto',
			}}
		>
			{children}
		</Typography>
	)
}
