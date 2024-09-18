import React, { useState } from 'react'
import CompCardGray from '../Components/Cards/CompCardGray'
import {
	Avatar,
	Box,
	Card,
	CardContent,
	Grid,
	InputAdornment,
	IconButton,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TextField,
	Typography,
	useMediaQuery,
	useTheme,
	Pagination,
	Stack,
	styled,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

// Datos de ejemplo para los estudiantes
const students = [
	{
		id: 1,
		name: 'Samantha William',
		level: 'A1',
		course: 'PRE-SENIOR MARZO',
		absences: 0,
		subject: 'PRE-SENIOR',
		time: '30 minutos',
		avatar: 'path_to_avatar_samantha',
	},
	{
		id: 2,
		name: 'Tony Soap',
		level: 'A1',
		course: 'PRE-SENIOR MARZO',
		absences: 0,
		subject: 'PRE-SENIOR',
		time: '30 minutos',
		avatar: 'path_to_avatar_tony',
	},
	{
		id: 3,
		name: 'Karen Hope',
		level: 'A1',
		course: 'PRE-SENIOR MARZO',
		absences: 0,
		subject: 'PRE-SENIOR',
		time: '30 minutos',
		avatar: 'path_to_avatar_karen',
	},
	{
		id: 4,
		name: 'Jordan Nico',
		level: 'A1',
		course: 'PRE-SENIOR MARZO',
		absences: 0,
		subject: 'PRE-SENIOR',
		time: '30 minutos',
		avatar: 'path_to_avatar_jordan',
	},
	{
		id: 5,
		name: 'Nadila Adja',
		level: 'A1',
		course: 'PRE-SENIOR MARZO',
		absences: 0,
		subject: 'PRE-SENIOR',
		time: '30 minutos',
		avatar: 'path_to_avatar_nadila',
	},
	{
		id: 6,
		name: 'Johnny Ahmad',
		level: 'A1',
		course: 'PRE-SENIOR MARZO',
		absences: 0,
		subject: 'PRE-SENIOR',
		time: '30 minutos',
		avatar: 'path_to_avatar_johnny',
	},
]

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

const EstudiantesLista = () => {
	const theme = useTheme()

	const [searchQuery, setSearchQuery] = useState('')
	const [currentPage, setCurrentPage] = useState(1)
	const itemsPerPage = 5

	const xs = useMediaQuery(theme.breakpoints.down('sm'))
	const md = useMediaQuery(theme.breakpoints.down('md'))
	const lg = useMediaQuery(theme.breakpoints.up('md'))

	const filteredStudents = students.filter((student) =>
		student.name.toLowerCase().includes(searchQuery.toLowerCase()),
	)

	const handleSearchChange = (event) => {
		setSearchQuery(event.target.value)
	}

	const handlePageChange = (event, value) => {
		setCurrentPage(value)
	}

	const paginatedStudents = filteredStudents.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage,
	)

	return (
		<Stack
			sx={{
				display: 'flex',
				margin: '0px auto',
				width: '90%',
				marginTop: '5%',
			}}
		>
			<Stack>
				<CompCardGray
					sx={{
						height: '245px',
						width: md ? '50%' : '100%',
					}}
				/>
			</Stack>

			<Stack
				sx={{
					maxWidth: '1700px',
					ml: '4%',
				}}
			>
				<Stack>
					<TextField
						variant='outlined'
						placeholder='Buscar nombre'
						value={searchQuery}
						onChange={handleSearchChange}
						InputProps={{
							startAdornment: (
								<InputAdornment position='start'>
									<IconButton>
										<SearchIcon />
									</IconButton>
								</InputAdornment>
							),
						}}
						sx={{
							m: '45px 0px 45px',
							width: lg ? '370px' : '90%',
							backgroundColor: 'white',
						}}
					/>
				</Stack>
				<Box
					sx={{
						padding: '20px',
						boxShadow: 'none',
						borderRadius: '20px',
						border: lg || md ? '1px solid lightgray' : 'none',
					}}
				>
					<CustomScrollbarTableContainer>
						<CustomScrollbarTableContainer>
							<Table sx={{ marginBottom: '35px' }}>
								<TableHead>
									<TableRow>
										<TableCell
											sx={{
												fontSize: xs ? '12px' : '14px',
												color: '#303972',
												fontWeight: 700,
												textAlign: lg ? 'left' : 'center',
												verticalAlign: 'middle',
												marginLeft: lg ? '20px' : '0px',
											}}
										>
											Nombre
										</TableCell>
										<TableCell
											sx={{
												fontSize: xs ? '12px' : '14px',
												color: '#303972',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Nivel
										</TableCell>
										<TableCell
											sx={{
												fontSize: xs ? '12px' : '14px',
												color: '#303972',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Curso
										</TableCell>
										<TableCell
											sx={{
												fontSize: xs ? '12px' : '14px',
												color: '#303972',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Inasistencias
										</TableCell>
										<TableCell
											sx={{
												fontSize: xs ? '12px' : '14px',
												color: '#303972',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Asignatura
										</TableCell>
										<TableCell
											sx={{
												fontSize: xs ? '12px' : '14px',
												color: '#303972',
												fontWeight: 700,
												textAlign: 'center',
												verticalAlign: 'middle',
											}}
										>
											Tiempo de uso
										</TableCell>
									</TableRow>
								</TableHead>
								<TableBody>
									{paginatedStudents.map((student) => (
										<TableRow key={student.id}>
											<TableCell>
												<Box
													sx={{
														display: 'flex',
														marginLeft: '12px',
														alignItems: 'center',
													}}
												>
													<Avatar
														src={student.avatar}
														sx={{
															width: xs ? 20 : 56,
															height: xs ? 20 : 56,
															mr: 4,
														}}
													/>
													<Typography
														sx={{
															fontSize: xs ? '12px' : '14px',
															color: '#303972',
															fontWeight: 'bold',
															mt: '20px',
														}}
													>
														{student.name}
													</Typography>
												</Box>
											</TableCell>
											<TableCell
												sx={{
													fontSize: xs ? '12px' : '14px',
													color: '#303972',
													fontWeight: 'bold',
													textAlign: 'center',
													verticalAlign: 'middle',
												}}
											>
												{student.level}
											</TableCell>
											<TableCell
												sx={{
													fontSize: xs ? '12px' : '14px',
													color: '#303972',
													fontWeight: 'bold',
													textAlign: 'center',
													verticalAlign: 'middle',
												}}
											>
												{student.course}
											</TableCell>
											<TableCell
												sx={{
													fontSize: xs ? '12px' : '14px',
													color: '#303972',
													fontWeight: 'bold',
													textAlign: 'center',
													verticalAlign: 'middle',
												}}
											>
												{student.absences}
											</TableCell>
											<TableCell
												sx={{
													fontSize: xs ? '12px' : '14px',
													color: '#303972',
													fontWeight: 'bold',
													textAlign: 'center',
													verticalAlign: 'middle',
												}}
											>
												{student.subject}
											</TableCell>
											<TableCell
												sx={{
													fontSize: xs ? '12px' : '14px',
													color: '#303972',
													fontWeight: '400',
													textAlign: 'center',
													verticalAlign: 'middle',
												}}
											>
												{student.time}
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</CustomScrollbarTableContainer>

						<Pagination
							count={Math.ceil(filteredStudents.length / itemsPerPage)}
							page={currentPage}
							onChange={handlePageChange}
							sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}
						/>
					</CustomScrollbarTableContainer>
				</Box>
			</Stack>
		</Stack>
	)
}

export default EstudiantesLista
