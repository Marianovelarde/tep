import React, { useState } from 'react'
import {
	Typography,
	Box,
	TextField,
	IconButton,
	InputAdornment,
	useTheme,
	useMediaQuery,
	Stack,
	Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Autocomplete,
	styled,
	OutlinedInput,
} from '@mui/material'
import CompCardGray from '../Components/Cards/CompCardGray'
import SearchIcon from '@mui/icons-material/Search'

const CustomScrollbarTableContainer = styled(TableContainer)`
	overflow-x: auto;

	::-webkit-scrollbar {
		height: 12px;
	}

	::-webkit-scrollbar-thumb {
		background-color: #c8c6c6;
		border-radius: 10px;
		max-width: 5px;
	}

	::-webkit-scrollbar-thumb:hover {
		background: #164773;
		width: '25px';
	}

	::-webkit-scrollbar-track {
		background: #e4e4f4;
	}

	::-webkit-scrollbar-corner {
		background: transparent;
	}

	::-webkit-scrollbar-button {
		display: none;
	}
`

const PageAcademicoInicio = () => {
	const theme = useTheme()
	const xs = useMediaQuery(theme.breakpoints.down('sm'))
	const md = useMediaQuery(theme.breakpoints.down('md'))
	const lg = useMediaQuery(theme.breakpoints.down('lg'))

	const [activeTab, setActiveTab] = useState('Próximas clases')

	const classes = [
		{
			asignatura: 'PRE-SENIOR',
			periodo: '2024',
			estado: 'En Progreso',
			curso: 'PRE-SENIOR MARZO',
			libro: 'Real word A1',
			docente: 'NOMBRE DEL DOCENTE',
		},
		{
			asignatura: 'PRE-JUNIOR',
			periodo: '2024',
			estado: 'En Progreso',
			curso: 'PRE-JUNIOR ABRIL',
			libro: 'Real word A2',
			docente: 'NOMBRE DEL DOCENTE',
		},
		{
			asignatura: 'SENIOR',
			periodo: '2024',
			estado: 'En Progreso',
			curso: 'SENIOR 5 ABRIL',
			libro: 'Real word B1',
			docente: 'NOMBRE DEL DOCENTE',
		},
		{
			asignatura: 'PRE-SENIOR',
			periodo: '2024',
			estado: 'pendiente',
			curso: 'PRE-SENIOR JUNIO',
			libro: 'Real word A1',
			docente: 'NOMBRE DEL DOCENTE',
		},
		{
			asignatura: 'PRE-JUNIOR',
			periodo: '2024',
			estado: 'pendiente',
			curso: 'PRE-JUNIOR JUNIO',
			libro: 'Real word B2',
			docente: 'NOMBRE DEL DOCENTE',
		},
	]

	const todos = [
		{ option: 1 },
		{ option: 2 },
		{ option: 3 },
		{ option: 4 },
		{ option: 5 },
	]

	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				width: '100%',
				mt: '5%',
				mb: '50px',
			}}
		>
			<Stack sx={{ width: '90%', mx: 'auto' }}>
				<CompCardGray />
			</Stack>
			<Box
				sx={{
					width: '90%',
					maxWidth: '1800px',
					justifyContent: 'center',
					m: '20px auto',
				}}
			>
				<Stack sx={{ margin: '30px 40px 0px 90px' }}>
					<Typography
						sx={{
							fontSize: xs ? '17px' : '28px',
							fontWeight: '700',
							color: 'gray',
						}}
					>
						Listado de cursos
					</Typography>
				</Stack>
				<Stack sx={{ alignItems: lg ? 'center' : 'flex-start' }}>
					<OutlinedInput
						required
						placeholder='Buscar '
						sx={{
							backgroundColor: 'white',
							color: '#858585',
							borderRadius: '8px',
							width: lg ? '90%' : '300px',
							height: '50px',
							border: 'none',
							margin: lg ? '5px ' : '40px 0px 40px 80px ',
						}}
						startAdornment={
							<InputAdornment position='start'>
								<SearchIcon />
							</InputAdornment>
						}
					/>
				</Stack>
				<Stack
					sx={{
						display: 'flex',
						flexDirection: lg ? 'column' : 'row',
						mb: '35px',
						justifyContent: md ? 'center' : 'space-around',
						alignItems: md ? 'center' : 'flex-start',
						margin: '20px 20px 50px 20px',
					}}
				>
					<Autocomplete
						disablePortal
						id='combo-box-demo'
						options={todos}
						sx={{ width: lg ? '90%' : 300, mb: lg ? 4 : 0 }}
						renderInput={(params) => (
							<TextField {...params} placeholder='Periodo: Todos' />
						)}
					/>
					<Autocomplete
						disablePortal
						options={todos}
						sx={{ width: lg ? '90%' : 300, mb: lg ? 4 : 0 }}
						renderInput={(params) => (
							<TextField {...params} placeholder='Programa: Todos' />
						)}
					/>
					<Autocomplete
						disablePortal
						options={todos}
						sx={{ width: lg ? '90%' : 300, mb: lg ? 4 : 0 }}
						renderInput={(params) => (
							<TextField {...params} placeholder='Asignatura: Todos' />
						)}
					/>
					<Autocomplete
						disablePortal
						options={todos}
						sx={{ width: lg ? '90%' : 300, mb: lg ? 4 : 0 }}
						renderInput={(params) => (
							<TextField
								{...params}
								placeholder='Estado: Pendiente, En progreso'
							/>
						)}
					/>
				</Stack>
				<Box
					sx={{
						margin: lg ? '5px' : '15px',
						maxWidth: '1600px',
						alignItems: 'center',
					}}
				>
					{activeTab === 'Próximas clases' && (
						<CustomScrollbarTableContainer>
							<Table
								sx={{
									border: '1px solid lightgray',
									borderRadius: '12px',
									minWidth: '500px',
									mb: '35px',
									maxWidth: '1600px',
								}}
							>
								<TableHead>
									<TableRow>
										<TableCell
											sx={{
												borderRight: '1px solid lightgray',
												minWidth: '120px',
												color: '#164773',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Curso
										</TableCell>
										<TableCell
											sx={{
												borderRight: '1px solid lightgray',
												minWidth: '120px',
												color: '#164773',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Periodo
										</TableCell>
										<TableCell
											sx={{
												borderRight: '1px solid lightgray',
												minWidth: '120px',
												color: '#164773',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Asignatura
										</TableCell>
										<TableCell
											sx={{
												borderRight: '1px solid lightgray',
												minWidth: '120px',
												color: '#164773',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Libro
										</TableCell>
										<TableCell
											sx={{
												borderRight: '1px solid lightgray',
												minWidth: '120px',
												color: '#164773',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Docente
										</TableCell>
										<TableCell
											sx={{
												borderRight: '1px solid lightgray',
												minWidth: '120px',
												color: '#164773',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Estado
										</TableCell>
									</TableRow>
								</TableHead>
								<TableBody>
									{classes.map((cls, index) => (
										<TableRow key={index}>
											<TableCell
												sx={{
													borderRight: '1px solid lightgray',
													borderBottom: '1px solid ligthgray',
													textAlign: 'center',
													verticalAlign: 'middle',
												}}
											>
												{cls.curso}
											</TableCell>
											<TableCell
												sx={{
													borderRight: '1px solid lightgray',
													borderBottom: '1px solid ligthgray',
													textAlign: 'center',
													verticalAlign: 'middle',
													color: '#164773',
													fontWeight: 700,
												}}
											>
												{cls.periodo}
											</TableCell>
											<TableCell
												sx={{
													borderRight: '1px solid lightgray',
													borderBottom: '1px solid ligthgray',
													textAlign: 'center',
													verticalAlign: 'middle',
													color: '#164773',
													fontWeight: 700,
												}}
											>
												{cls.asignatura}
											</TableCell>
											<TableCell
												sx={{
													borderRight: '1px solid lightgray',
													borderBottom: '1px solid ligthgray',
													textAlign: 'center',
													verticalAlign: 'middle',
													color: '#164773',
													fontWeight: 700,
												}}
											>
												{cls.libro}
											</TableCell>
											<TableCell
												sx={{
													borderRight: '1px solid lightgray',
													borderBottom: '1px solid ligthgray',
													textAlign: 'center',
													verticalAlign: 'middle',
													color: '#164773',
													fontWeight: 700,
												}}
											>
												{cls.docente}
											</TableCell>
											<TableCell
												sx={{
													borderRight: '1px solid lightgray',
													borderBottom: '1px solid ligthgray',
													textAlign: 'center',
													verticalAlign: 'middle',
													color:
														cls.estado === 'En Progreso'
															? '#036B26'
															: '#344054',
													fontSize: xs ? '12px' : '1px',
													fontWeight: 700,
												}}
											>
												<Typography
													sx={{
														backgroundColor:
															cls.estado === 'En Progreso'
																? '#E0FAE8'
																: '#F0F2F5',
														borderRadius: '20px',
														padding: '4px',
													}}
												>
													{cls.estado}
												</Typography>
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</CustomScrollbarTableContainer>
					)}
					{activeTab === 'Clases anteriores' && (
						<Box sx={{ textAlign: 'center', py: 4 }}>
							<Typography variant='h6' color='text.secondary'>
								No hay clases anteriores.
							</Typography>
						</Box>
					)}
				</Box>
			</Box>
		</Box>
	)
}

export default PageAcademicoInicio
