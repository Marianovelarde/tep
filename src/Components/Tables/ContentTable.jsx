import React from 'react'
import { useSelector } from 'react-redux'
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
} from '@mui/material'
import { selectItems } from '../../Redux/Slices/tableSlice'

export default function ContentTable() {
	const items = useSelector(selectItems)

	return (
		<TableContainer component={Paper} sx={{ maxHeight: 400 }}>
			<Table stickyHeader>
				<TableHead>
					<TableRow>
						<TableCell>Ir al libro</TableCell>
						<TableCell>Unidad</TableCell>
						<TableCell>Estado</TableCell>
						<TableCell>Ver actividades</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{items.map((item) => (
						<TableRow key={item.id}>
							<TableCell>
								<Link href='#' color='inherit'>
									📚
								</Link>
							</TableCell>
							<TableCell>{item.unit}</TableCell>
							<TableCell>
								<Typography
									variant='body2'
									sx={{
										display: 'inline-block',
										padding: '2px 8px',
										borderRadius: '16px',
										backgroundColor:
											item.status === 'En progreso' ? 'green' : 'grey',
										color: 'white',
									}}
								>
									{item.status}
								</Typography>
							</TableCell>
							<TableCell>
								<Link
									href='#'
									color='inherit'
									underline='hover'
									sx={{ color: 'green' }}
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
