import { GraficCard, StatisticsCardContainer, TableExams } from '@/Components'
import { useTheme } from '@emotion/react'
import { Box, Stack, Tab, Tabs, Typography, useMediaQuery } from '@mui/material'
import { useState } from 'react'

export default function PageStatistics() {
	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
	const [tabValue, setTabValue] = useState(0)

	const handleTabChange = (event, newValue) => {
		setTabValue(newValue)
	}

	return (
		<Box
			sx={{
				backgroundColor: '#EDEDED',
				minHeight: '1023px',
				width: '100%', // Asegura que ocupe el 100% del ancho disponible
				height: '100%',
				minWidth: '1618px',
			}}
		>
			<Stack
				sx={{
					mt: '80px',
					ml: isDesktop ? '88px' : '30px',
					mr: isDesktop ? '88px' : '30px',
				}}
			>
				<Box sx={{ display: 'flex', flexDirection: 'row' }}>
					<Box sx={{ flex: 1 }}>
						<Typography
							sx={{
								fontWeight: 700,
								fontSize: '30px',
								lineHeight: '48px',
								color: '#1F2633',
								mb: '16px',
							}}
						>
							Mis estadísticas
						</Typography>
						<Box>
							<Typography
								sx={{
									fontWeight: 400,
									fontSize: '20px',
									lineHeight: '16px',
									color: '#484964',
									whiteSpace: 'nowrap',
								}}
							>
								Aquí podrás ver tu progreso en los materiales de estudio, tus
								exámenes y calificaciones.
							</Typography>
						</Box>
						<Box sx={{ mt: '60px' }}>
							{/* Tabs Component */}
							<Tabs
								value={tabValue}
								onChange={handleTabChange}
								indicatorColor='primary'
								textColor='primary'
								sx={{ borderBottom: 1, borderColor: 'divider' }} // Agrega una línea divisoria entre las pestañas
							>
								<Tab
									label='Tareas Terminadas'
									sx={{
										fontWeight: 700,
										fontSize: '25px',
										lineHeight: '48px',
										color: '#868A90',
									}}
								/>
								<Tab
									label='Exámenes'
									sx={{
										fontWeight: 700,
										fontSize: '25px',
										lineHeight: '48px',
										color: '#868A90',
									}}
								/>
							</Tabs>
							<Box sx={{ mt: 2 }}>
								{tabValue === 0 && <StatisticsCardContainer />}
								{tabValue === 1 && <TableExams />}
							</Box>
						</Box>
					</Box>
					<Box
						sx={{
							ml: '60px',
						}}
					>
						{/* Ocultamos el grafico en exámenes o.. ¿Mostramos el gráfico cuando esta activo tareas terminadas? */}
						{tabValue === 0 && <GraficCard />}
					</Box>
				</Box>
			</Stack>
		</Box>
	)
}
