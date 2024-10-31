import { useState, useEffect } from 'react'
import {
	Modal,
	TextField,
	Button,
	FormControl,
	InputLabel,
	Select,
	MenuItem,
	Box,
	TableContainer,
	Table,
	TableHead,
	TableRow,
	TableCell,
	TableBody,
	Typography,
	Menu,
	Link,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { useGetBooksQuery } from '@/Redux/Slices/bookSliceApi'
import {
	useDeleteCoursesMutation,
	useGetByIdQuery,
	useGetCoursesQuery,
	usePatchCoursesMutation,
	usePostCoursesMutation,
} from '@/Redux/Slices/courseSlice'
import { useGetLevelsQuery } from '@/Redux/Slices/levelsSlice'

const CreateCourse = () => {
	//Info de formulario
	const [courseName, setCourseName] = useState('')
	const [startDate, setStartDate] = useState('')
	const [asignatureId, setAsignature] = useState('')
	const [bookId, setBook] = useState('')
	const [teacherId, setTeacher] = useState('')

	//Modal
	const [open, setOpen] = useState(false)
	const [selectedCourseId, setSelectedCourseId] = useState(null)

	const [teachers, setTeachers] = useState([])
	const [loading, setLoading] = useState(true)
	const token = localStorage.getItem('token')

	const { data: books } = useGetBooksQuery()
	const { data: asignatures } = useGetLevelsQuery()
	const {
		data: courses,
		refetch,
		error,
	} = useGetCoursesQuery(undefined, {
		refetchOnFocus: true,
		refetchOnReconnect: true,
		refetchOnMountOrArgChange: true,
	})
	const { data: selectedCourse, isLoading } = useGetByIdQuery(
		selectedCourseId,
		{ skip: !selectedCourseId },
	)
	const [patchCourses] = usePatchCoursesMutation()
	const [createCourse] = usePostCoursesMutation()
	const [deleteCourse] = useDeleteCoursesMutation()

	useEffect(() => {
		if (open && selectedCourseId && selectedCourse) {
			if (isLoading) {
				console.log('Loading...')
			}
			setCourseName(selectedCourse.courseName)
			setStartDate(selectedCourse.startDate)
			setAsignature(selectedCourse.asignatureId._id)
			setBook(selectedCourse.bookId._id)
			setTeacher(selectedCourse.teacherId._id)
			console.log('editando:', courseName)
		} else if (open && !selectedCourseId) {
			setCourseName('')
			setStartDate('')
			setAsignature('')
			setBook('')
			setTeacher('')
			refetch()
		}
	}, [open, selectedCourseId, selectedCourse, isLoading])

	const handleOpen = (_id = null) => {
		setSelectedCourseId(_id)
		setOpen(!open)
	}

	const handleClose = () => {
		setOpen(!open)
		setCourseName('')
		setStartDate('')
		setAsignature('')
		setBook('')
		setTeacher('')
		setSelectedCourseId(null)
	}

	const handleSaveCourse = () => {
		if (selectedCourseId) {
			const course = {
				_id: selectedCourseId,
				courseName,
				startDate,
				asignatureId,
				bookId,
				teacherId,
			}

			patchCourses(course)
				.unwrap()
				.then(() => {
					refetch()
					alert('Curso actualizado con exito')
					handleClose()
				})
				.catch((error) => {
					alert('Error al actualizar el curso')
					console.error('Error updating course:', error)
				})
		} else {
			const newCourse = {
				courseName,
				startDate,
				asignatureId,
				bookId,
				teacherId,
			}
			createCourse(newCourse)
				.unwrap()
				.then(() => {
					refetch()
					alert('Curso creado con exito')
					handleClose()
				})
				.catch((error) => {
					alert('Error al crear el curso')
					console.error('Error creating course:', error)
				})
		}
	}

	// Traer los docentes
	useEffect(() => {
		setLoading(true) // Establecer carga antes de hacer la solicitud
		fetch('https://tep-back.onrender.com/api/teachers', {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		})
			.then((response) => response.json())
			.then((data) => {
				setTeachers(data.data)
				setLoading(false)
				console.log(data.data)
			})
			.catch((error) => {
				console.error('Error fetching teachers:', error)
				setLoading(false) // Asegúrate de establecer la carga a false incluso en error
			})
	}, [token])

	const handleDeleteCourse = (id) => {
		deleteCourse(id)
			.unwrap()
			.then(() => {
				alert('curso eliminado con exito')
				refetch()
				handleClose()
			})
			.catch((error) => {
				alert('Error al eliminar el curso')
				console.error('Error deleting curso:', error)
			})
	}

	const ModalCourse = () => {
		return (
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
			>
				<Box
					sx={{
						bgcolor: 'background.paper',
						boxShadow: 24,
						p: 6,
						position: 'absolute',
						top: '50%',
						left: '50%',
						transform: 'translate(-50%, -50%)',
						width: 800,
					}}
				>
					<Typography
						id='modal-modal-title'
						variant='h6'
						component='h2'
						sx={{ mb: 2, color: 'gray' }}
					>
						{selectedCourseId ? 'Editar curso' : 'Crear nuevo curso'}
					</Typography>
					<Box
						align='center'
						sx={{
							display: 'grid',
							gridTemplateColumns: 'repeat(3, 2fr)',
							gap: 2,
						}}
					>
						<Box id='courseName'>
							<Typography sx={{ color: 'primary.main' }}>
								{' '}
								nombre curso{' '}
							</Typography>
							<TextField
								margin='normal'
								required
								fullWidth
								id='courseName'
								label='Nombre del curso'
								name='courseName'
								autoFocus
								value={courseName}
								onChange={(e) => setCourseName(e.target.value)}
								sx={{ my: 1 }}
							/>
						</Box>
						<Box id='startDate'>
							<Typography sx={{ color: 'primary.main' }}>
								Fecha de inicio
							</Typography>
							<TextField
								label='Fecha de inicio'
								type='date'
								InputLabelProps={{ shrink: true }}
								fullWidth
								value={startDate.slice(0, 10)}
								onChange={(e) => setStartDate(e.target.value)}
								sx={{ my: 1 }}
							/>
						</Box>
						<Box id='asignature'>
							<Typography sx={{ color: 'primary.main' }}>Nivel</Typography>
							<FormControl fullWidth sx={{ my: 1 }}>
								<InputLabel>Nivel</InputLabel>
								<Select
									value={asignatureId}
									onChange={(e) => setAsignature(e.target.value)}
								>
									{loading ? (
										<MenuItem>Loading...</MenuItem>
									) : asignatures.data && asignatures.data.length > 0 ? (
										asignatures.data.map((asignature) => (
											<MenuItem key={asignature._id} value={asignature._id}>
												{asignature.asignatureName}
											</MenuItem>
										))
									) : (
										<MenuItem disabled>No hay niveles disponibles</MenuItem>
									)}
								</Select>
							</FormControl>
						</Box>
						<Box id='book'>
							<Typography sx={{ color: 'primary.main' }}>Libro</Typography>
							<FormControl fullWidth sx={{ my: 1 }}>
								<InputLabel>Libro</InputLabel>
								<Select
									value={bookId}
									onChange={(e) => setBook(e.target.value)} 
								>
									{books && books.length > 0 ? (
										books.map((book) => (
											<MenuItem key={book._id} value={book._id}>
												{book.title}
											</MenuItem>
										))
									) : (
										<MenuItem disabled>No books available</MenuItem>
									)}
								</Select>
							</FormControl>
						</Box>
						<Box id='teacher'>
							<Typography sx={{ color: 'primary.main' }}>Docente</Typography>
							<FormControl fullWidth sx={{ my: 1 }}>
								<InputLabel>teacher</InputLabel>
								<Select
									value={teacherId}
									onChange={(e) => setTeacher(e.target.value)}
								>
									{loading ? (
										<MenuItem>Loading...</MenuItem>
									) : teachers && teachers.length > 0 ? (
										teachers.map((teacher) => (
											<MenuItem key={teacher._id} value={teacher._id}>
												{teacher.firstName} {teacher.lastName}
											</MenuItem>
										))
									) : (
										<MenuItem disabled>No teachers available</MenuItem>
									)}
								</Select>
							</FormControl>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
						<Button
							variant='contained'
							fullWidth
							onClick={handleSaveCourse}
							sx={{ mt: 2, mr: 2 }}
						>
							{selectedCourseId ? 'Editar' : 'Crear'}
						</Button>
						{selectedCourseId && (
							<Button
								variant='contained'
								color='error'
								sx={{ mt: 2 }}
								fullWidth
								onClick={() => handleDeleteCourse(selectedCourseId)}
							>
								{'Eliminar curso'}
							</Button>
						)}
					</Box>
				</Box>
			</Modal>
		)
	}
	const [filterValue, setFilterValue] = useState('')
	// const [periodFilter, setPeriodFilter] = useState('Todos');
	const [levelFilter, setLevelFilter] = useState('Todos')
	const [bookFilter, setBookFilter] = useState('Todos')
	const [teacherFilter, setTeacherFilter] = useState('Todos')

	const filteredCourses = (Array.isArray(courses) ? courses : []).filter(
		(course) => {
			const matchesFilterValue = Object.keys(course).some(
				(key) =>
					typeof course[key] === 'string' &&
					course[key].toLowerCase().includes(filterValue.toLowerCase()),
			)

			// const matchesPeriod = periodFilter === 'Todos' || new Date(course.startDate).getFullYear() === parseInt(periodFilter);
			const matchesLevel =
				levelFilter === 'Todos' || course.asignatureId._id === levelFilter
			const matchesBook =
				bookFilter === 'Todos' || course.bookId._id === bookFilter
			const matchesTeacher =
				teacherFilter === 'Todos' || course.teacherId._id === teacherFilter

			return matchesFilterValue && matchesLevel && matchesBook && matchesTeacher
		},
	)

	return (
		<>
			<Box sx={{ overflow: 'auto', scrollbarWidth: 'thin' }}>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'space-around',
						alignItems: 'center',
						margin: 2,
					}}
				>
					<Typography
						sx={{
							fontWeight: 'bold',
							color: '#164773',
							fontSize: '1.5rem',
							color: 'grey',
						}}
					>
						Cursos
					</Typography>
					<Box
						sx={{
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'space-between',
						}}
					>
						<TextField
							fullWidth
							// label="Filtrar por nombre"
							type='text'
							placeholder='Buscar por nombre'
							value={filterValue}
							onChange={(e) => setFilterValue(e.target.value)}
							sx={{ maxWidth: '300px', height: '50px', paddingRight: 6 }}
						/>
						<Button
							sx={{ height: '50px', width: '15rem' }}
							onClick={() => handleOpen()}
						>
							Crear nuevo curso
						</Button>
					</Box>
				</Box>

				<Box
					align='center'
					sx={{
						padding: 2,
						display: 'grid',
						gridTemplateColumns: {
							md: 'repeat(4, auto)',
							xs: 'repeat(1, auto)',
							xl: 'repeat(3, auto)',
						},
						gap: 2,
						my: 2,
						width: '50%',
						mx: 'auto',
					}}
				>
					<Select
						sx={{ height: '3rem', color: 'grey' }}
						value={levelFilter}
						onChange={(e) => setLevelFilter(e.target.value)}
					>
						<MenuItem sx={{ height: '3rem', color: 'grey' }} value={'Todos'}>
							Nivel: todos
						</MenuItem>
						{loading ? (
							<MenuItem>Loading...</MenuItem>
						) : asignatures.data && asignatures.data.length > 0 ? (
							asignatures.data.map((asignature) => (
								<MenuItem key={asignature._id} value={asignature._id}>
									{asignature.asignatureName}
								</MenuItem>
							))
						) : (
							<MenuItem disabled>No hay niveles disponibles</MenuItem>
						)}
					</Select>
					<Select
						sx={{ height: '3rem', color: 'grey' }}
						value={bookFilter}
						onChange={(e) => setBookFilter(e.target.value)}
					>
						<MenuItem value={'Todos'}>Libro: todos</MenuItem>
						{loading ? (
							<MenuItem>Loading...</MenuItem>
						) : books && books.length > 0 ? (
							books.map((book) => (
								<MenuItem key={book._id} value={book._id}>
									{book.title}
								</MenuItem>
							))
						) : (
							<MenuItem disabled>No hay libros disponibles</MenuItem>
						)}
					</Select>
					<Select
						sx={{ height: '3rem', color: 'grey' }}
						value={teacherFilter}
						onChange={(e) => setTeacherFilter(e.target.value)}
					>
						<MenuItem value={'Todos'}>docentes: todos</MenuItem>
						{loading ? (
							<MenuItem>Loading...</MenuItem>
						) : teachers && teachers.length > 0 ? (
							teachers.map((teacher) => (
								<MenuItem key={teacher._id} value={teacher._id}>
									{teacher.firstName} {teacher.lastName}
								</MenuItem>
							))
						) : (
							<MenuItem disabled>No hay docentes disponibles</MenuItem>
						)}
					</Select>
				</Box>
			</Box>
			<Box
				sx={{
					overflowY: 'auto',
					flex: 1,
					width: { xs: '80%', md: '80%' },
					paddingBottom: '50px',
					mx: 'auto',
				}}
			>
				<TableContainer
					sx={{
						width: { xs: '100%', md: '100%' },
						borderRadius: '8px',
						boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
						backgroundColor: '#f9fafc',
						mb: 4,
					}}
				>
					<Table aria-label='styled table'>
						<TableHead>
							<TableRow sx={{ backgroundColor: '#f1f3f5' }}>
								<TableCell>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Curso
									</Typography>
								</TableCell>

								<TableCell align='left'>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Fecha de inicio
									</Typography>
								</TableCell>
								<TableCell align='left'>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Nivel
									</Typography>
								</TableCell>

								<TableCell align='left'>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Libro
									</Typography>
								</TableCell>
								<TableCell align='left'>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Docente
									</Typography>
								</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{courses ? (
								filteredCourses.map((course) => (
									<TableRow
										key={course._id}
										sx={{
											'&:last-child td, &:last-child th': { border: 0 },
											'&:hover': { backgroundColor: '#eef2f7' }, // Efecto hover
										}}
									>
										<TableCell
											component='th'
											scope='row'
											sx={{ color: '#164773' }}
										>
											{course.courseName}
										</TableCell>
										<TableCell align='left' sx={{ color: '#164773' }}>
											{new Date(course.startDate).toLocaleDateString()}
										</TableCell>

										<TableCell align='left' sx={{ color: '#164773' }}>
											{course.asignatureId?.asignatureName}
										</TableCell>
										<TableCell align='left' sx={{ color: '#164773' }}>
											{course.bookId?.title}
										</TableCell>
										<TableCell align='left' sx={{ color: '#164773' }}>
											{course.teacherId?.firstName} {course.teacherId?.lastName}
										</TableCell>

										<TableCell align='left'>
											{
												<Link
													content='Administrar'
													sx={{ cursor: 'pointer' }}
													onClick={() => handleOpen(course._id)}
												>
													{'Administrar'}
												</Link>
											}
										</TableCell>
									</TableRow>
								))
							) : (
								<TableRow>
									<TableCell align='center'>
										<Typography>No hay resultados</Typography>
									</TableCell>
								</TableRow>
							)}
						</TableBody>
					</Table>
				</TableContainer>

				{ModalCourse()}
			</Box>
		</>
	)
}

export default CreateCourse
