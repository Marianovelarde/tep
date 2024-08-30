import {
	Box,
	CircularProgress,
	LinearProgress,
	Typography,
} from '@mui/material'
import { useSelector } from 'react-redux'
import { selectItems } from '../../Redux/Slices/tableStatisticsSlice'

export default function GraficCard() {
	// Obtener las tareas desde Redux
	const tasks = useSelector(selectItems)

	// Calcular el porcentaje de progreso total
	const totalProgress =
		tasks.reduce((acc, task) => acc + task.taskProgress, 0) / tasks.length

	// Calcular el porcentaje de tareas completadas y pendientes
	const completedTasks = tasks.filter(
		(task) => task.status === 'Terminado',
	).length
	// eslint-disable-next-line no-unused-vars
	const pendingTasks = tasks.length - completedTasks
	const completionPercentage = (completedTasks / tasks.length) * 100
	const pendingPercentage = 100 - completionPercentage

	return (
		<Box
			sx={{
				width: '381.78px',
				height: '854px',
				backgroundColor: '#FFFFFF',
				borderRadius: '8px',
				alignItems: 'center',
				justifyContent: 'center',
				textAlign: 'center',
				p: 2,
			}}
		>
			<Box>
				<Typography
					sx={{
						fontWeight: 700,
						fontSize: '25px',
						lineHeight: '48px',
						color: '#1F2633',
						mb: '20px',
						mt: '46px',
					}}
				>
					Estadística general
				</Typography>
			</Box>

			<Box
				sx={{
					position: 'relative',
					display: 'inline-flex',
					alignItems: 'center',
					justifyContent: 'center',
					mb: '40px',
					mt: '20px',
				}}
			>
				{/* Gráfico redondo */}
				<CircularProgress
					variant='determinate'
					value={totalProgress}
					size={300}
					thickness={3}
					sx={{
						color: '#46BD84',
					}}
				/>
				<Box
					sx={{
						top: 0,
						left: 0,
						bottom: 0,
						right: 0,
						position: 'absolute',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					{/* Texto en el centro del gráfico */}
					<Typography
						variant='caption'
						component='div'
						color='textSecondary'
						sx={{
							fontSize: '40px',
							fontWeight: 900,
							lineHeight: '48.76px',
							color: '#46BD84',
						}}
					>
						{totalProgress.toFixed(0)}%
					</Typography>
				</Box>
			</Box>

			{/* Barras de progreso lineal */}
			<Box sx={{ mt: '60px' }}>
				<Box>
					<Typography
						sx={{
							mb: 1,
							fontWeight: 600,
							fontSize: '20px',
							lineHeight: '23.44px',
							color: '#535353',
						}}
					>
						Contenido realizado con éxito
					</Typography>
					<LinearProgress
						variant='determinate'
						value={completionPercentage}
						sx={{
							my: 1,
							width: '90%',
							ml: '12px',
							'& .MuiLinearProgress-bar': {
								backgroundColor: '#46BD84',
							},
						}}
					/>
					<Typography sx={{ textAlign: 'right', mr: '28px' }}>
						{completionPercentage.toFixed(0)}%
					</Typography>
				</Box>
				<Box>
					<Typography
						sx={{
							mb: 1,
							fontWeight: 600,
							fontSize: '20px',
							lineHeight: '23.44px',
							color: '#535353',
						}}
					>
						Contenido pendiente
					</Typography>
					<LinearProgress
						variant='determinate'
						value={pendingPercentage}
						sx={{
							my: 1,
							width: '90%',
							ml: '12px',
							'& .MuiLinearProgress-bar': {
								backgroundColor: '#D3D3D3', // Color para el contenido pendiente
							},
						}}
					/>
					<Typography sx={{ textAlign: 'right', mr: '28px' }}>
						{pendingPercentage.toFixed(0)}%
					</Typography>
				</Box>
			</Box>
		</Box>
	)
}
