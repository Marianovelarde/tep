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
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import {
	useGetBooksQuery
} from '@/Redux/Slices/bookSliceApi'
import {
	useDeleteCoursesMutation,
	useGetByIdQuery,
	useGetCoursesQuery,
	usePatchCoursesMutation,
	usePostCoursesMutation,
} from '@/Redux/Slices/courseSlice'

const CreateCourse = () => {
	const [courseName, setCourseName] = useState('')
	const [startDate, setStartDate] = useState('')
	const [asignatureId, setAsignature] = useState('')
	const [bookId, setBook] = useState('')
	const [teacherId, setTeacher] = useState('')

	const [open, setOpen] = useState(false)
	const [selectedCourseId, setSelectedCourseId] = useState(null)

	const [asignatures, setAsignatures] = useState([])
	const [teachers, setTeachers] = useState([])
	// const [courses, setCourses] = useState([])
	const [loading, setLoading] = useState(true)
	const token = localStorage.getItem('token')

	const { data: books } = useGetBooksQuery()
	const { data: courses, refetch, error } = useGetCoursesQuery()
	const { data: selectedCourse, isLoading } = useGetByIdQuery(
		selectedCourseId,
		{ skip: !selectedCourseId },
	)
	const [patchCourses] = usePatchCoursesMutation()

	useEffect(() => {
		if (open && selectedCourse && selectedCourseId) {
			if (isLoading) {
				console.log('Loading...')
			}
			setCourseName(selectedCourse.courseName)
			setStartDate(selectedCourse.startDate)
			setAsignature(selectedCourse.asignatureId._id)
			setBook(selectedCourse.bookId._id)
			setTeacher(selectedCourse.teacherId._id)
			console.log('informacion del curso a editar:', courseName, startDate, asignatureId, bookId, teacherId)
		} else if (open && !selectedCourseId) {
			setCourseName('')
			setStartDate('')
			setAsignature('')
			setBook('')
			setTeacher('')
		}
	}, [selectedCourse, isLoading, selectedCourseId, open])

	const handleOpen = (_id = null) => {
		setSelectedCourseId(_id)
		setOpen(true)
	}

	const handleClose = () => {
		setOpen(false)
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
					alert('Curso actualizado con exito')
					handleClose()
					refetch()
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
					alert('Curso creado con exito')
					handleClose()
					refetch()
				})
				.catch((error) => {
					alert('Error al crear el curso')
					console.error('Error creating course:', error)
				})
		}
	}

	// Traer las asignaturas
	useEffect(() => {
		fetch('https://tep-back.onrender.com/api/asignatures', {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		})
			.then((response) => response.json())
			.then((data) => {
				setAsignatures(data.data)
				setLoading(false)
				console.log(data.data)
			})
			.catch((error) => console.error('Error fetching asignatures:', error))
		setLoading(false)
	}, [token])

	// Traer los docentes
	useEffect(() => {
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
			.catch((error) => console.error('Error fetching teachers:', error))
		setLoading(false)
	}, [token])

	const [createCourse] = usePostCoursesMutation()

	const handleCreateCourse = () => {
		const newCourse = { courseName, bookId, teacherId, asignatureId, startDate }
		createCourse(newCourse)
			.unwrap()
			.then(() => {
				alert('curso creado con éxito')
				setCourseName('')
				setStartDate('')
				setAsignature('')
				setBook('')
				setTeacher('')
				refetch()
			})
		error && alert('Error al crear el libro')
	}

	const [deleteCourse] = useDeleteCoursesMutation()
	const handleDeleteCourse = (id) => {
		deleteCourse(id)
			.unwrap()
			.then(() => {
				alert('curso eliminado con exito')
				refetch()
			})
			.catch((error) => {
				alert('Error al eliminar el curso')
				console.error('Error deleting curso:', error)
			})
	}

	// const handleEditCourse = (courseId) => {
	// 	console.log('Course ID:', courseId)
	// 	alert('Curso editado con exito')
	// }

	const ModalCourse = () => {
		return (
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
			>

				<Box sx={{
					bgcolor: 'background.paper',
					boxShadow: 24,
					p: 6, position: 'absolute',
					top: '50%',
					left: '50%',
					transform: 'translate(-50%, -50%)',
					width: 800,
				}}>
					<Typography id='modal-modal-title' variant='h6' component='h2' sx={{ mb: 2, color: 'gray' }}>
						{selectedCourseId ? 'Editar curso' : 'Crear nuevo curso'}
					</Typography>
					<Box
						align='center'
						sx={{

							display: 'grid',
							gridTemplateColumns: 'repeat(3, 2fr)',
							gap: 2,
						}}>
						<Box id='courseName'>
							<Typography sx={{color: 'primary.main'}}> nombre curso </Typography>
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
							<Typography sx={{color: 'primary.main'}}>Fecha de inicio</Typography>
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
							<Typography sx={{color: 'primary.main'}}>Nivel</Typography>
							<FormControl fullWidth sx={{ my: 1 }}>
								<InputLabel>Nivel</InputLabel>
								<Select
									value={asignatureId}
									onChange={(e) => setAsignature(e.target.value)}
								>
									{loading ? (
										<MenuItem>Loading...</MenuItem>
									) : asignatures && asignatures.length > 0 ? (
										asignatures.map((asignature) => (
											<MenuItem key={asignature._id} value={asignature._id}>
												{asignature.asignatureName}
											</MenuItem>
										))
									) : (
										<MenuItem disabled>No asignatures available</MenuItem>
									)}
								</Select>
							</FormControl>
						</Box>
						<Box id='book'>
							<Typography sx={{color: 'primary.main'}}>Libro</Typography>
							<FormControl fullWidth sx={{ my: 1 }}>
								<InputLabel>Libro</InputLabel>
								<Select
									value={bookId}
									onChange={(e) => setBook(e.target.value)} // Llamar a handleSelectBook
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
							<Typography sx={{color: 'primary.main'}}>Docente</Typography>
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
					<Button
						variant='contained'
						fullWidth
						onClick={handleSaveCourse}
						sx={{ mt: 2 }}
					>
						{selectedCourseId ? 'Editar' : 'Crear'}
					</Button>
				</Box>
			</Modal>
		)
	}

	return (
		<Box
			sx={{
				overflowY: 'auto',
				flex: 1,
				width: { xs: '100%', md: '100%' },
				paddingBottom: '50px',
			}}
		>
			<Box
				sx={{
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
					margin: 2,
				}}
			>
				<Typography
					sx={{ fontWeight: 'bold', color: '#164773', fontSize: '1.5rem' }}
				>
					Listado de cursos
				</Typography>
				<Button onClick={() => handleOpen()}>Crear nuevo curso</Button>
			</Box>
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
									Course Name
								</Typography>
							</TableCell>

							<TableCell align='left'>
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
									Start Date
								</Typography>
							</TableCell>
							<TableCell align='left'>
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
									Teacher Name
								</Typography>
							</TableCell>
							<TableCell align='left'>
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
									Book asign
								</Typography>
							</TableCell>
							<TableCell align='left'>
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
									Editar
								</Typography>
							</TableCell>
							<TableCell align='left'>
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
									Borrar
								</Typography>
							</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{courses ? (
							courses.map((course) => (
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
										{course.teacherId?.firstName} {course.teacherId?.lastName}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{course.bookId?.title}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{
											<Button onClick={() => handleOpen(course._id)}>
												{<EditIcon />}
											</Button>
										}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{
											<Button onClick={() => handleDeleteCourse(course._id)}>
												{<DeleteIcon />}
											</Button>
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
	)
}

export default CreateCourse

// import React, { useState, useMemo } from 'react';
// import {
// 	TextField,
// 	Button,
// 	Select,
// 	MenuItem,
// 	FormControl,
// 	InputLabel,
// 	Table,
// 	TableBody,
// 	TableCell,
// 	TableContainer,
// 	TableHead,
// 	TableRow,
// 	Paper
// } from '@mui/material';
// import { useGetCoursesQuery } from '@/Redux/Slices/courseSlice';

// // const cursos = [
// //   { curso: "PRE-SENIOR MARZO", periodo: "2024", nivel: "A1", libro: "REAL WORD A1", teacher: "NOMBRE DEL teacher" },
// //   { curso: "PRE-JUNIOR ABRIL", periodo: "2024", nivel: "A2", libro: "REAL WORD A2", teacher: "NOMBRE DEL teacher" },
// //   { curso: "SENIOR 5 ABRIL", periodo: "2024", nivel: "A2", libro: "REAL WORD A2", teacher: "NOMBRE DEL teacher" },
// //   { curso: "PRE-SENIOR JUNIO", periodo: "2024", nivel: "B1", libro: "REAL WORD B1", teacher: "NOMBRE DEL teacher" },
// //   { curso: "PRE-JUNIOR JUNIO", periodo: "2024", nivel: "B2", libro: "REAL WORD B2", teacher: "NOMBRE DEL teacher" },
// // ];

// export default function CreateCourse() {

// 	const {data:cursos} = useGetCoursesQuery()

// 	console.log('cursos', cursos)

// 	const [filters, setFilters] = useState({
// 		courseName: '',
// 		asignatureId: '',
// 		bookId: '',
// 		teacherId: '',
// 		buscar: '',
// 	  });

// 	  const handleFilterChange = (key, value) => {
// 		setFilters(prev => ({ ...prev, [key]: value }));
// 	  };

// 	  const filteredCursos = useMemo(() => {
// 		return cursos.filter(curso => {
// 		  return (
// 			(filters.courseName === '' || curso._id === filters.courseName) &&
// 			(filters.asignatureId === '' || curso.asignatureId._id === filters.asignatureId) &&
// 			(filters.bookId === '' || curso.bookId._id === filters.bookId) &&
// 			(filters.teacherId === '' || curso.teacherId._id === filters.teacherId) &&
// 			(filters.buscar === '' ||
// 			  curso._id.toLowerCase().includes(filters.buscar.toLowerCase()) ||
// 			  curso.courseName.toLowerCase().includes(filters.buscar.toLowerCase()) ||
// 			  curso.asignatureId._id.toLowerCase().includes(filters.buscar.toLowerCase()) ||
// 			  curso.asignatureId.asignatureName.toLowerCase().includes(filters.buscar.toLowerCase()) ||
// 			  curso.bookId._id.toLowerCase().includes(filters.buscar.toLowerCase()) ||
// 			  curso.bookId.title.toLowerCase().includes(filters.buscar.toLowerCase()) ||
// 			  curso.teacherId._id.toLowerCase().includes(filters.buscar.toLowerCase()) ||
// 			  `${curso.teacherId.firstName} ${curso.teacherId.lastName}`.toLowerCase().includes(filters.buscar.toLowerCase())
// 			)
// 		  );
// 		});
// 	  }, [filters]);

// 	  const uniqueValues = (key) => {
// 		if (key === 'courseName') {
// 		  return cursos.map(curso => ({ id: curso._id, name: curso.courseName }));
// 		} else if (key === 'asignatureId') {
// 		  return Array.from(new Set(cursos.map(curso => JSON.stringify(curso.asignatureId))))
// 			.map(str => JSON.parse(str));
// 		} else if (key === 'bookId') {
// 		  return Array.from(new Set(cursos.map(curso => JSON.stringify(curso.bookId))))
// 			.map(str => JSON.parse(str));
// 		} else if (key === 'teacherId') {
// 		  return Array.from(new Set(cursos.map(curso => JSON.stringify(curso.teacherId))))
// 			.map(str => JSON.parse(str));
// 		}
// 		return [];
// 	  };

// 	  return (
// 		<div style={{ padding: '20px' }}>
// 		  <h1>Cursos</h1>
// 		  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
// 			<TextField
// 			  label="Buscar curso"
// 			  variant="outlined"
// 			  value={filters.buscar}
// 			  onChange={(e) => handleFilterChange('buscar', e.target.value)}
// 			  style={{ width: '300px' }}
// 			/>
// 			<Button variant="contained" color="primary">
// 			  Crear nuevo curso
// 			</Button>
// 		  </div>
// 		  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '20px' }}>
// 			{[
// 			  { key: 'courseName', label: 'Curso' },
// 			  { key: 'asignatureId', label: 'Asignatura' },
// 			  { key: 'bookId', label: 'Libro' },
// 			  { key: 'teacherId', label: 'Docente' }
// 			].map((filter) => (
// 			  <FormControl key={filter.key} fullWidth>
// 				<InputLabel id={`${filter.key}-label`}>{filter.label}</InputLabel>
// 				<Select
// 				  labelId={`${filter.key}-label`}
// 				  value={filters[filter.key]}
// 				  label={filter.label}
// 				  onChange={(e) => handleFilterChange(filter.key, e.target.value)}
// 				>
// 				  <MenuItem value="">Todos</MenuItem>
// 				  {uniqueValues(filter.key).map((value) => (
// 					<MenuItem key={value._id} value={value._id}>
// 					  {filter.key === 'courseName' ? value.name :
// 					   filter.key === 'asignatureId' ? value.asignatureName :
// 					   filter.key === 'bookId' ? value.title :
// 					   `${value.firstName} ${value.lastName}`}
// 					</MenuItem>
// 				  ))}
// 				</Select>
// 			  </FormControl>
// 			))}
// 		  </div>
// 		  <TableContainer component={Paper}>
// 			<Table>
// 			  <TableHead>
// 				<TableRow>
// 				  <TableCell>ID</TableCell>
// 				  <TableCell>Curso</TableCell>
// 				  <TableCell>Fecha de inicio</TableCell>
// 				  <TableCell>Asignatura</TableCell>
// 				  <TableCell>Libro</TableCell>
// 				  <TableCell>Docente</TableCell>
// 				  <TableCell>Acciones</TableCell>
// 				</TableRow>
// 			  </TableHead>
// 			  <TableBody>
// 				{filteredCursos.map((curso) => (
// 				  <TableRow key={curso._id}>
// 					<TableCell>{curso._id}</TableCell>
// 					<TableCell>{curso.courseName}</TableCell>
// 					<TableCell>{new Date(curso.startDate).toLocaleDateString()}</TableCell>
// 					<TableCell>{curso.asignatureId.asignatureName}</TableCell>
// 					<TableCell>{curso.bookId.title}</TableCell>
// 					<TableCell>{`${curso.teacherId.firstName} ${curso.teacherId.lastName}`}</TableCell>
// 					<TableCell>
// 					  <Button variant="outlined" color="primary">
// 						Administrar
// 					  </Button>
// 					</TableCell>
// 				  </TableRow>
// 				))}
// 			  </TableBody>
// 			</Table>
// 		  </TableContainer>
// 		</div>
// 	  );
// 	}
