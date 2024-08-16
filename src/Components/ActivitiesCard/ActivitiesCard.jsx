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

export default function ActivitiesCard({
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
				marginBottom: isDesktop ? '28px' : '18px',
				marginTop: isDesktop ? '0' : '18px',
			}}
		>
			<Table
				sx={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '8px' }}
			>
				<TableHead>
					<TableRow>
						<TableCell
							sx={{
								color: '#000000',
								fontWeight: '600',
								fontSize: '18px',
								lineHeight: '21.94px',
								borderRight: '1px solid #E5E5E5',
							}}
						>
							{unit}
						</TableCell>
						<TableCell
							sx={{
								color: '#303972',
								fontWeight: '600',
								fontSize: '18px',
								lineHeight: '27px',
								textAlign: 'center',
								borderRight: '1px solid #E5E5E5',
							}}
						>
							Estado
						</TableCell>
						<TableCell
							sx={{
								color: '#303972',
								fontWeight: '600',
								fontSize: '18px',
								lineHeight: '27px',
								textAlign: 'center',
								borderRight: '1px solid #E5E5E5',
							}}
						>
							Fecha Límite
						</TableCell>
						<TableCell></TableCell>
					</TableRow>
				</TableHead>

				<TableBody>
					<TableRow>
						<TableCell sx={{ borderRight: '1px solid #E5E5E5' }}>
							<Box>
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
								<Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
									<Typography
										variant='body2'
										sx={{
											fontWeight: '500',
											fontSize: '14px',
											lineHeight: '20px',
											color: '#000000',
											letterSpacing: '0.3px',
										}}
									>
										Task Progress
									</Typography>
									<Typography
										variant='body2'
										sx={{
											color: '#121212',
											fontSize: '14px',
											fontWeight: '500',
											lineHeight: '20px',
											letterSpacing: '0.3px',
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
										width: '100%',
									}}
								/>
							</Box>
						</TableCell>

						<TableCell
							sx={{
								textAlign: 'center',
								borderRight: '1px solid #E5E5E5',
							}}
						>
							<Typography
								variant='body2'
								sx={{
									fontWeight: '500',
									fontSize: isDesktop ? '14px' : '10px',
									lineHeight: isDesktop ? '20.3px' : '14.5px',
									letterSpacing: '-0.5%',
									display: 'inline-block',
									padding: '0px, 8px, 0px, 8px',
									borderRadius: '16px',
									backgroundColor: '#E7F6EC',
									color: '#036B26',
								}}
							>
								{status}
							</Typography>
						</TableCell>

						<TableCell
							sx={{
								textAlign: 'center',
								borderRight: '1px solid #E5E5E5',
							}}
						>
							<Typography
								variant='body2'
								sx={{
									color: '#FF462D',
									fontSize: '14px',
									fontWeight: '600',
									lineHeight: '17.07px',
								}}
							>
								{deadline}
							</Typography>
						</TableCell>
						<TableCell
							sx={{
								textAlign: 'center',
							}}
						>
							<Button
								variant='contained'
								sx={{
									backgroundColor: '#2EA4FE',
									color: '#000000',
									fontSize: '14px',
									fontWeight: '600',
									lineHeight: '30px',
								}}
							>
								IR A LA TAREA
							</Button>
						</TableCell>
					</TableRow>
				</TableBody>
			</Table>
		</Box>
	)
}
