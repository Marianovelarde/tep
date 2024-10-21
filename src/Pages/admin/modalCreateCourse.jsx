import React, { useState, useEffect } from 'react';
import { TextField, Button, FormControl, InputLabel, Select, MenuItem, Grid } from '@mui/material';

// Componente de creación de curso
const CreateCourse = () => {
    const [courseName, setCourseName] = useState('');
    const [startDate, setStartDate] = useState('');
    const [period, setPeriod] = useState('');
    const [asignature, setAsignature] = useState('');
    const [book, setBook] = useState('');
    const [teacher, setTeacher] = useState('');

    const [asignatures, setAsignatures] = useState([]);
    const [books, setBooks] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');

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
                console.log(data.data)
            })
            .catch((error) => console.error('Error fetching asignatures:', error));
    }, []);

    // Traer los libros
    useEffect(() => {
        fetch('https://tep-back.onrender.com/api/books', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                setBooks(data.data)
                console.log(data.data)
            })
            .catch((error) => console.error('Error fetching books:', error));
    }, []);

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
                console.log(data.data)
            })

            .catch((error) => console.error('Error fetching teachers:', error));
    }, []);

    // Manejar la creación del curso
    const handleCreateCourse = () => {
        const courseData = { courseName, startDate, period, asignature, book, teacher };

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
                // Lógica adicional después de crear el curso
            })
            .catch((error) => console.error('Error creating course:', error));
    };

    return (
        <Grid container spacing={2} style={{ padding: '20px', width: '50%', align: 'center', marginLeft: '25%' }}>
            <Grid item xs={12}>
                <h2>Cursos Virtuales</h2>
            </Grid>
            <Grid item xs={12}>
                <TextField
                    label="Nombre del curso"
                    variant="outlined"
                    fullWidth
                    value={courseName}
                    onChange={(e) => setCourseName(e.target.value)}
                />
            </Grid>
            <Grid item xs={12}>
                <TextField
                    label="Fecha de inicio"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                />
            </Grid>
            <Grid item xs={12}>
                <TextField
                    label="Período"
                    placeholder="Ejemplo: 2024"
                    fullWidth
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                />
            </Grid>
            <Grid item xs={12}>
                <FormControl fullWidth>
                    <InputLabel>Asignatura</InputLabel>
                    <Select
                        value={asignature}
                        onChange={(e) => setAsignature(e.target.value)}
                    >
                        {asignatures && asignatures.length > 0 ? (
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
            </Grid>
            <Grid item xs={12}>
                <FormControl fullWidth>
                    <InputLabel>Libro</InputLabel>
                    <Select
                        value={book}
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
            </Grid>
            <Grid item xs={12}>
                <FormControl fullWidth>
                    <InputLabel>Docente</InputLabel>
                    <Select
                        value={teacher}
                        onChange={(e) => setTeacher(e.target.value)}
                    >
                        {teachers && teachers.length > 0 ? (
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
            </Grid>
            <Grid item xs={12}>
                <Button variant="contained" color="primary" onClick={handleCreateCourse}>
                    Crear curso
                </Button>
                <Button variant="outlined" color="secondary" style={{ marginLeft: '10px' }}>
                    Cancelar
                </Button>
            </Grid>
        </Grid>
    );
};

export default CreateCourse;
