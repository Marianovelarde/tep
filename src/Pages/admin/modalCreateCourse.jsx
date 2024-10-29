import { useState, useEffect } from 'react'
import {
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
import { useGetBooksQuery } from '@/Redux/Slices/bookSliceApi'
import { useDeleteCoursesMutation, useGetCoursesQuery, usePostCoursesMutation } from '@/Redux/Slices/courseSlice'

const CreateCourse = () => {
	const [courseName, setCourseName] = useState('')
	const [startDate, setStartDate] = useState('')
	const [asignatureId, setAsignature] = useState('')
	const [bookId, setBook] = useState('')
	const [teacherId, setTeacher] = useState('')


	const [asignatures, setAsignatures] = useState([])
	const [teachers, setTeachers] = useState([])
	// const [courses, setCourses] = useState([])
	const [loading, setLoading] = useState(true)
	const token = localStorage.getItem('token')

	const { data: books } = useGetBooksQuery()
	const { data: courses, refetch, error } = useGetCoursesQuery()
	// Traer los cursos
	// useEffect(() => {
	// 	fetch('https://tep-back.onrender.com/api/courses', {
	// 		headers: {
	// 			Authorization: `Bearer ${token}`,
	// 		},
	// 	})
	// 		.then((response) => response.json())
	// 		.then((data) => {
	// 			setCourses(data.data)
	// 			setLoading(false)
	// 			console.log(data.data)
	// 		})
	// 		.catch((error) => console.error('Error fetching courses:', error))
	// 	setLoading(false)
	// }, [token])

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
		const newCourse = {courseName, bookId,teacherId,asignatureId,startDate};
		createCourse(newCourse)
			.unwrap()
			.then(() => {
				alert('curso creado con éxito');
				setCourseName('');
				setStartDate('');
				setAsignature('');
				setBook('');
				setTeacher('');
				refetch();
			})
		error && alert('Error al crear el libro');
	};
	// const handleCreateCourse = () => {
	// 	const courseData = {
	// 		courseName,
	// 		bookId,
	// 		teacherId,
	// 		asignatureId,
	// 		startDate,
	// 	}

	// 	fetch('https://tep-back.onrender.com/api/courses', {
	// 		method: 'POST',
	// 		headers: {
	// 			'Content-Type': 'application/json',
	// 			Authorization: `Bearer ${token}`,
	// 		},
	// 		body: JSON.stringify(courseData),
	// 	})
	// 		.then((response) => response.json())
	// 		.then((data) => {
	// 			console.log('Course created:', data)
	// 			alert('Curso creado con exito')
	// 		})
	// 		.catch((error) => console.error('Error creating course:', error))
	// }


	const [deleteCourse] = useDeleteCoursesMutation()
	const handleDeleteCourse = (id) => {
		deleteCourse(id)
			.unwrap()
			.then(() => {
				alert('curso eliminado con exito');
				refetch();
			})
			.catch((error) => {
				alert('Error al eliminar el curso');
				console.error('Error deleting curso:', error);
			})
			}

	// const handleDeleteCourse = (courseId) => {
	// 	fetch(`https://tep-back.onrender.com/api/courses/${courseId}`, {
	// 		method: 'DELETE',
	// 		headers: {
	// 			'Content-Type': 'application/json',
	// 			Authorization: `Bearer ${token}`,
	// 		},
	// 	})
	// 		.then((response) => response.json())
	// 		.then((data) => {
	// 			console.log('Course deleted:', data)
	// 			alert('Curso eliminado con exito')
	// 		})
	// 		.catch((error) => console.error('Error deleting course:', error))
	// }

	const handleEditCourse = (courseId) => {
		console.log('Course ID:', courseId)
		alert('Curso editado con exito')
	}

	// const handleSelectBook = (event) => {
	//     const bookId = event.target.value;
	//     setBook(bookId);
	//     dispatch(selectedBook(bookId)); // Usamos dispatch para seleccionar el libro
	// };

	return (
		<Box sx={{ 
      overflowY: 'auto', 
      flex: 1,
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      width: {xs: '90%', md: '100%'},
      paddingBottom: '50px',
    }}>
			<TableContainer
				sx={{
					width: {xs: '100%', md: '60%'},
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
											<Button onClick={() => handleEditCourse(course._id)}>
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

      <Typography 
        sx={{
          paddingLeft: '20px',
          paddingTop: '30px',
          color: '#2B3674',
        }}
      >
        Crear Cursos Virtuales
      </Typography>

			<Box width={'60%'} sx={{ mx: 'auto' }}>
				<TextField
					label='Nombre del curso'
					variant='outlined'
					fullWidth
					value={courseName}
					onChange={(e) => setCourseName(e.target.value)}
					sx={{ my: 1 }}
				/>

				<TextField
					label='Fecha de inicio'
					type='date'
					InputLabelProps={{ shrink: true }}
					fullWidth
					value={startDate}
					onChange={(e) => setStartDate(e.target.value)}
					sx={{ my: 1 }}
				/>
				<FormControl fullWidth sx={{ my: 1 }}>
					<InputLabel>Asignatura</InputLabel>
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

				{/*}
            {selectedBook && (
                <Typography variant="body1" sx={{ mt: 2 }}>
                    Libro seleccionado: {selectedBook.title}
                </Typography>
            )}
                {*/}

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

				<Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
					<Button
						variant='contained'
						color='primary'
						onClick={handleCreateCourse}
						fullWidth
					>
						Crear curso
					</Button>
					<Button
						variant='outlined'
						color='secondary'
						style={{ marginLeft: '10px' }}
					>
						Cancelar
					</Button>
				</Box>
			</Box>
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