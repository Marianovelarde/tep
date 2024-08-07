import { Box, Divider, Typography } from '@mui/material'
import React from 'react'
import FormSettings from './FormSettings'

// =========================================================
// Constate provisoria hasta la implementación de Redux
// =========================================================
const countryList = [
	'Argentina',
	'Australia',
	'Brazil',
	'Canada',
	'China',
	'France',
	'Germany',
	'India',
	'Japan',
	'United States',
]

export default function Settings() {
	return (
		<Box sx={{ backgroundColor: '#EDEDED' }}>
			{/* Primera Sección: Títulos y Subtítulos */}
			<Box sx={{ marginBottom: '40px' }}>
				<Typography
					sx={{
						fontSize: '30px',
						fontWeight: '700',
						marginTop: '80px',
						lineHeight: '48px',
						textAlign: 'center',
					}}
					variant='h1'
				>
					Información general
				</Typography>
				<Typography
					sx={{
						fontSize: '16px',
						fontWeight: '400',
						marginTop: '10px',
						lineHeight: '16px',
						textAlign: 'center',
					}}
					variant='h2'
				>
					Mantén tu información actualizada
				</Typography>
			</Box>

			<Divider
				sx={{
					borderColor: '#C1BBEB',
					width: '95%',
					marginLeft: 'auto',
					marginRight: 'auto',
				}}
			/>
			{/* Segunda Sección: Formulario */}
			<FormSettings countries={countryList} />
		</Box>
	)
}
