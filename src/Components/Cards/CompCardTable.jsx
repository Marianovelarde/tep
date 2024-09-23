import {
	Paper,
	Stack,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography,
	IconButton,
	useTheme,
	useMediaQuery,
} from '@mui/material'

function createData(name, calories, fat, carbs) {
	return { name, calories, fat, carbs }
}

const rows = [
	createData(
		'Pre-Senior',
		'Pre-Senior Marzo',
		'Nombre del docente',
		'lunes 4 DE MARZO 2024 09:55 A.M. ',
	),
	createData(
		'Pre-Senior',
		'Pre-Senior Marzo',
		'Nombre del docente',
		'lunes 4 DE MARZO 2024 09:55 A.M. ',
	),
	createData(
		'Pre-Senior',
		'Pre-Senior Marzo',
		'Nombre del docente',
		'lunes 4 DE MARZO 2024 09:55 A.M. ',
	),
	createData(
		'Pre-Senior',
		'Pre-Senior Marzo',
		'Nombre del docente',
		'lunes 4 DE MARZO 2024 09:55 A.M. ',
	),
	createData(
		'Pre-Senior',
		'Pre-Senior Marzo',
		'Nombre del docente',
		'lunes 4 DE MARZO 2024 09:55 A.M. ',
	),
]

const titulos = ['Asignatura', 'Curso', 'Docente', 'Inicio']

const CompCardTable = () => {
	const theme = useTheme()
	const xs = useMediaQuery(theme.breakpoints.down('sm'))
	const md = useMediaQuery(theme.breakpoints.down('md'))

	return (
		<Stack
			sx={{
				marginTop: { xs: '10%', lg: '2%' },
				paddingTop: '80px',
				paddingBottom: '50px',
				width: '100%',
				alignItems: 'center',
			}}
		>
			<Stack
				sx={{
					width: '100%',
					minWidth: xs ? '300px' : '480px',
					maxWidth: '1200px',
				}}
			>
				<Stack
					direction='row'
					spacing={1}
					sx={{ display: 'flex', alignItems: 'center', paddingBottom: '15px' }}
				>
					<IconButton
						sx={{
							color: '#164773',
							fontSize: xs ? '16px' : '20px',
							fontWeight: 700,
						}}
					>
						Proximas clases
					</IconButton>
					<Stack
						sx={{ width: '1px', height: '15px', backgroundColor: 'gray' }}
					/>
					<IconButton
						sx={{
							fontSize: xs ? '16px' : '20px',
							fontWeight: '400',
							backgroundColor: 'none',
						}}
					>
						Clases anteriores
					</IconButton>
				</Stack>
			</Stack>
			<TableContainer
				component={Paper}
				sx={{
					width: '100%',
					height: 'auto',
					minWidth: xs ? '300px' : '480px',
					maxWidth: '1200px',
					border: '1px solid lightgray',
					borderRadius: '5px',
					padding: xs ? '10px' : '18px',
				}}
				variant='outlined'
			>
				<Table size='small'>
					<TableHead sx={{ height: xs ? '50px' : '60px' }}>
						<TableRow>
							{titulos.map((titulo, index) => (
								<TableCell key={index} align='left'>
									<Typography
										sx={{ fontWeight: 600, fontSize: xs ? '14px' : '18px' }}
										color={'primary'}
									>
										{titulo}
									</Typography>
								</TableCell>
							))}
						</TableRow>
					</TableHead>
					<TableBody>
						{rows.map((row, index) => (
							<TableRow
								key={index}
								sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
							>
								<TableCell
									component='th'
									scope='row'
									sx={{
										border: 0,
										height: xs ? '30px' : '35px',
										width: xs ? '150px' : '200px',
									}}
								>
									<Typography
										sx={{ fontSize: xs ? '10px' : '14px', fontWeight: 500 }}
										color='primary'
									>
										{row.name}
									</Typography>
								</TableCell>
								<TableCell
									align='left'
									sx={{ border: 0, width: xs ? '200px' : '250px' }}
								>
									<Typography
										sx={{ fontSize: xs ? '10px' : '14px', fontWeight: 500 }}
										color='primary'
									>
										{row.calories}
									</Typography>
								</TableCell>
								<TableCell
									align='left'
									sx={{ border: 0, width: xs ? '180px' : '220px' }}
								>
									<Typography
										sx={{ fontSize: xs ? '10px' : '14px', fontWeight: 500 }}
										color='primary'
									>
										{row.fat}
									</Typography>
								</TableCell>
								<TableCell align='left' sx={{ border: 0 }}>
									<Typography
										sx={{ fontSize: xs ? '10px' : '14px', fontWeight: 500 }}
										color='primary'
									>
										{row.carbs}
									</Typography>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</Stack>
	)
}

export default CompCardTable
