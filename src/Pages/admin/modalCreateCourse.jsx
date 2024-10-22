import React, { useState, useEffect } from 'react';
import { TextField, Button, FormControl, InputLabel, Select, MenuItem, Box, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
// import { useDispatch, useSelector } from 'react-redux';
// import { selectSelectedBook } from '../redux/booksSlice';

const CreateCourse = () => {
    const [courseName, setCourseName] = useState('');
    const [startDate, setStartDate] = useState('');
    const [asignatureId, setAsignature] = useState('');
    const [bookId, setBook] = useState('');
    const [teacherId, setTeacher] = useState('');

    const [books, setBooks]=useState([]);

    const [asignatures, setAsignatures] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');

    // const books = useSelector((state) => state.books); // Obtener libros desde Redux
    // const selectedBook = useSelector(selectSelectedBook); // Obtener el libro seleccionado

        // const dispatch = useDispatch(); // Crear dispatch
    // Traer los cursos
    useEffect(() => {
        fetch('https://tep-back.onrender.com/api/courses', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                setCourses(data.data)
                setLoading(false)
                console.log(data.data)
            })
            .catch((error) => console.error('Error fetching courses:', error));
        setLoading(false);
    }, [token]);

    // Traer las asignaturas
    useEffect(() => {
        fetch('https://tep-back.onrender.com/api/asignatures', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                setAsignatures(data.data);
                setLoading(false);
                console.log(data.data);
            })
            .catch((error) => console.error('Error fetching asignatures:', error));
        setLoading(false);
    }, [token]);

    // Traer los docentes
    useEffect(() => {
        fetch('https://tep-back.onrender.com/api/teachers', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                setTeachers(data.data);
                setLoading(false);
                console.log(data.data);
            })
            .catch((error) => console.error('Error fetching teachers:', error));
        setLoading(false);
    }, [token]);

    const handleCreateCourse = () => {
        const courseData = { courseName, bookId, teacherId, asignatureId, startDate };

        fetch('https://tep-back.onrender.com/api/courses', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(courseData),
        })
            .then((response) => response.json())
            .then((data) => {
                console.log('Course created:', data);
                alert('Curso creado con exito');
            })
            .catch((error) => console.error('Error creating course:', error));
    }


    const handleDeleteCourse = (courseId) => {

        fetch(`https://tep-back.onrender.com/api/courses/${courseId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                console.log('Course deleted:', data);
                alert('Curso eliminado con exito');
            })
            .catch((error) => console.error('Error deleting course:', error));
    }

    const handleEditCourse = (courseId) => {
        console.log('Course ID:', courseId);
        alert('Curso editado con exito');
    }

    // const handleSelectBook = (event) => {
    //     const bookId = event.target.value;
    //     setBook(bookId);
    //     dispatch(selectedBook(bookId)); // Usamos dispatch para seleccionar el libro
    // };

    return (
        <Box width={'100vw'} height={'100vh'} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

            <TableContainer
                sx={{
                    width: '50%',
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
                            {/* <TableCell align='left'>
                                    <Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
                                        Book Name
                                    </Typography>
                                </TableCell> */}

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
                        {
                            courses ? (courses.map((course) => (
                                <TableRow
                                    key={course._id}
                                    sx={{
                                        '&:last-child td, &:last-child th': { border: 0 },
                                        '&:hover': { backgroundColor: '#eef2f7' }, // Efecto hover
                                    }}
                                >
                                    <TableCell component='th' scope='row' sx={{ color: '#164773' }}>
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
                                        {<Button onClick={() => handleEditCourse(course._id)}>{<EditIcon />}</Button>}
                                    </TableCell>
                                    <TableCell align='left' sx={{ color: '#164773' }}>
                                        {<Button onClick={() => handleDeleteCourse(course._id)}>{<DeleteIcon />}</Button>}
                                    </TableCell>
                                </TableRow>
                            ))
                            ) : (
                                <TableRow>
                                    <TableCell align="center">
                                        <Typography>No hay resultados</Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                    </TableBody>
                </Table>
            </TableContainer>

            <h2>Cursos Virtuales</h2>

            <Box width={'50%'} sx={{ mx: 'auto' }}>
                <TextField
                    label="Nombre del curso"
                    variant="outlined"
                    fullWidth
                    value={courseName}
                    onChange={(e) => setCourseName(e.target.value)}
                    sx={{ my: 1 }}
                />

                <TextField
                    label="Fecha de inicio"
                    type="date"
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
                        onChange={books} // Llamar a handleSelectBook
                    >
                        {books && books.length > 0 ? (
                            books.map((book) => (
                                <MenuItem key={book.id} value={book.id}>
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
                    <InputLabel>Docente</InputLabel>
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
                    <Button variant="contained" color="primary" onClick={handleCreateCourse} fullWidth>
                        Crear curso
                    </Button>
                    <Button variant="outlined" color="secondary" style={{ marginLeft: '10px' }}>
                        Cancelar
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default CreateCourse;
