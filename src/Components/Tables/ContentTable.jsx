import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper,
	Link,
	Typography,
	useMediaQuery,
} from '@mui/material'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { selectItems, fetchUnitsForBook } from '../../Redux/Slices/tableSlice'
import { useTheme } from '@emotion/react'
import { Link as RouterLink } from 'react-router-dom'



export default function ContentTable() {
	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
	const items = useSelector(selectItems)
	const dispatch = useDispatch()

	// Dispatch para generar las unidades basadas en el libro seleccionado
	useEffect(() => {
		dispatch(fetchUnitsForBook())
	}, [dispatch])

	return (
		<TableContainer
			component={Paper}
			sx={{
				maxHeight: 400,
				borderRadius: '10px',
				overflowY: 'auto', // Habilita el scroll vertical
				scrollbarWidth: 'none', // Para Firefox
				msOverflowStyle: 'none', // Para IE y Edge
				position: 'relative',
				mt: isDesktop ? '0' : '45px',
			}}
		>
			<Table stickyHeader>
				<TableHead>
					<TableRow>
						<TableCell
							sx={{
								textAlign: 'center',
								fontWeight: isDesktop ? '700' : '600',
								fontSize: isDesktop ? '12px' : '10px',
								lineHeight: isDesktop ? '16px' : '12.19px',
								color: '#164773',
							}}
						>
							Ir al libro
						</TableCell>
						<TableCell
							sx={{
								fontWeight: isDesktop ? '700' : '600',
								fontSize: isDesktop ? '12px' : '10px',
								lineHeight: isDesktop ? '16px' : '12.19px',
								color: '#164773',
							}}
						>
							Unidad
						</TableCell>
						<TableCell
							sx={{
								textAlign: 'center',
								fontWeight: isDesktop ? '700' : '600',
								fontSize: isDesktop ? '12px' : '10px',
								lineHeight: isDesktop ? '16px' : '12.19px',
								color: '#164773',
							}}
						>
							Estado
						</TableCell>
						<TableCell
							sx={{
								textAlign: isDesktop ? 'right' : 'center',
								paddingRight: isDesktop ? '40px' : '0',
								fontWeight: isDesktop ? '700' : '600',
								fontSize: isDesktop ? '12px' : '10px',
								lineHeight: isDesktop ? '16px' : '12.19px',
								color: '#164773',
							}}
						>
							Ver actividades
						</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{items.map((item) => (
						<TableRow key={item.id}>
							<TableCell sx={{ textAlign: 'center' }}>
								<Link href={item.link} color='inherit'>
									<OpenInNewIcon
										sx={{ fontSize: isDesktop ? '16px' : '12px' }}
									/>
								</Link>
							</TableCell>
							<TableCell
								sx={{
									fontWeight: isDesktop ? '400' : '600',
									fontSize: isDesktop ? '14px' : '10px',
									lineHeight: isDesktop ? '17px' : '12.19px',
									color: '#164773',
								}}
							>
								{item.unit}
							</TableCell>
							<TableCell
								sx={{
									textAlign: 'center',
								}}
							>
								<Typography
									variant='body2'
									sx={{
										fontWeight: '500',
										fontSize: isDesktop ? '12px' : '10px',
										lineHeight: isDesktop ? '17px' : '14.5px',
										letterSpacing: '-0.5%',
										display: 'inline-block',
										padding: '0px, 8px, 0px, 8px',
										borderRadius: '16px',
										backgroundColor:
											item.status === 'En progreso' ? '#E7F6EC' : '#F0F2F5',
										color:
											item.status === 'En progreso' ? '#036B26' : '#344054',
									}}
								>
									{item.status}
								</Typography>
							</TableCell>
							<TableCell
								sx={{
									textAlign: isDesktop ? 'right' : 'center',
									paddingRight: isDesktop ? '40px' : '0',
								}}
							>
								<Link
									component={RouterLink}
									to={`/homeStudent/content/activities/${item.id}`}
									color='inherit'
									underline='hover'
									sx={{
										color: '#036B26',
										fontWeight: isDesktop ? '500' : '600',
										fontSize: isDesktop ? '14px' : '10px',
										lineHeight: isDesktop ? '16px' : '12.19px',
										textDecoration: 'underline',
									}}
								>
									Ver actividades
								</Link>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	)
}
