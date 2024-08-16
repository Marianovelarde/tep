import { useTheme } from '@emotion/react'
import {
	Box,
	Button,
	LinearProgress,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableRow,
	Typography,
	useMediaQuery,
} from '@mui/material'
import React from 'react'

export default function StatisticsCardMobile({
	unit,
	vocabularyExercise,
	taskProgress,
	status,
	deadline,
}) {
	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

	return (
		<Box
			sx={{
				marginTop: '18px',
				backgroundColor: '#FFFFFF',
				borderRadius: '8px',
				width: '100%',
			}}
		>
			<Box
				sx={{
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
				}}
			>
				<Typography
					sx={{
						fontWeight: '700',
						fontSize: '16px',
						lineHeight: '13.12px',
						mt: '24px',
						ml: '11px',
					}}
				>
					{unit}
				</Typography>
				<Typography
					variant='body2'
					sx={{
						fontWeight: '500',
						fontSize: '10px',
						lineHeight: '14.5px',
						letterSpacing: '-0.5%',
						display: 'inline-block',
						padding: '0px, 8px, 0px, 8px',
						borderRadius: '16px',
						backgroundColor: '#E7F6EC',
						color: '#036B26',
						mt: '24px',
						mr: '13px',
					}}
				>
					{status}
				</Typography>
			</Box>
			<hr />
			<Box sx={{ mt: '21px' }}>
				<Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
					<Typography
						variant='body2'
						sx={{
							fontWeight: '500',
							fontSize: '10px',
							lineHeight: '14.5px',
							color: '#121212',
							ml: '12px',
						}}
					>
						Task Progress
					</Typography>
					<Typography
						variant='body2'
						sx={{
							color: '#121212',
							fontSize: '10px',
							fontWeight: '600',
							lineHeight: '14.5px',
							mr: '13px',
						}}
					>
						{taskProgress}%
					</Typography>
				</Box>
				<LinearProgress
					variant='determinate'
					value={taskProgress}
					sx={{
						my: 1,
						width: '90%',
						ml: '12px',
						'& .MuiLinearProgress-bar': {
							backgroundColor: '#46BD84',
						},
					}}
				/>
			</Box>
			<Box
				sx={{
					display: 'flex',
					justifyContent: 'space-between',
					mt: '25px',
					textAlign: 'center',
					ml: '12px',
					mr: '6px',
				}}
			>
				<Typography
					sx={{
						fontWeight: '600',
						fontSize: '12px',
						lineHeight: '14.63px',
						color: '#000000',
					}}
				>
					{vocabularyExercise}
				</Typography>
				<Box>
					<Typography
						sx={{
							fontWeight: '600',
							fontSize: '12px',
							lineHeight: '14.63px',
							color: '#303972',
						}}
					>
						Fecha límite
					</Typography>
					<Typography
						sx={{
							fontWeight: '400',
							fontSize: '12px',
							lineHeight: '14.63px',
							color: '#FF462D',
						}}
					>
						{deadline}
					</Typography>
				</Box>
			</Box>
			<Box sx={{ mt: '30px', ml: '12px' }}>
				<Button
					variant='contained'
					sx={{
						backgroundColor: '#2EA4FE',
						color: '#000000',
						fontSize: '16px',
						fontWeight: '600',
						lineHeight: '19.5px',
						mb: '34px',
					}}
				>
					IR A LA TAREA
				</Button>
			</Box>
		</Box>
	)
}
