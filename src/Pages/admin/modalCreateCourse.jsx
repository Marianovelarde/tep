import React, { useState, useEffect } from 'react';
import { TextField, Button, FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';

// Componente de creación de curso
const CreateCourse = () => {
    const [courseName, setCourseName] = useState('');
    const [startDate, setStartDate] = useState('');
    const [period, setPeriod] = useState('');
    const [asignatureId, setAsignature] = useState('');
    const [bookId, setBook] = useState('');
    const [teacherId, setTeacher] = useState('');

    const [asignatures, setAsignatures] = useState([]);
    const [books, setBooks] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');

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

    // Traer los libros
    useEffect(() => {
        fetch('https://tep-back.onrender.com/api/books', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                setBooks(data.data);
                setLoading(false);
                console.log(data.data);
            })
            .catch((error) => console.error('Error fetching books:', error));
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
        const courseData = { courseName,bookId, teacherId, asignatureId, startDate };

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
    };

    return (
        <Box width={'100vw'} height={'100vh'} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Box>
                <h1>Cursos existentes</h1>

                {loading ? (
                    <p>Cargando...</p>
                ) : courses.length > 0 ? (
                    <ul>
                        {courses.map((course) => (
                            <li style={{ marginBottom: '10px' }} key={course._id}>{course.courseName}</li> 
                        ))}
                    </ul>
                ) : (
                    <p>No hay Cursos disponibles</p>
                )}
            </Box>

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
                        onChange={(e) => setBook(e.target.value)}
                    >
                        {loading ? (
                            <MenuItem>Loading...</MenuItem>
                        ) : books && books.length > 0 ? (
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
