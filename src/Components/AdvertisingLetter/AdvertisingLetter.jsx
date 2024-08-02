import { useTheme } from '@emotion/react'
import { Box, Typography, useMediaQuery } from '@mui/material'
import React from 'react'

export default function AdvertisingLetter() {
    // =========================================================
	// Beackpoint en constantes: Solo para Desktop
	// =========================================================
	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

	return (
		<Box
			sx={{
				width: '100%',
				height: isDesktop ? '245.85px' : '178.02px',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				backgroundColor: '#D9D9D9',
				mt: isDesktop ? '60px' : '5px',
			}}
		>
			<Typography variant='h1' sx={{ fontSize: isDesktop ? '30px' : '30px', fontWeight: '700' }}>Publicidad</Typography>
		</Box>
	)
}
