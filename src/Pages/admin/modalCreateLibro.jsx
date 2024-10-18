import React, { useState, useEffect } from 'react'
import { TextField, Grid, Button, Box } from '@mui/material'

// Componente de creación de curso
const CreateBook = () => {
	const [title, setBookTitle] = useState('')
	const [description, setBookDescription] = useState('')

	const [books, setBooks] = useState([])

	const token = localStorage.getItem('token')

	// Traer los libros
	useEffect(() => {
		fetch('https://tep-back.onrender.com/api/books', {
            method: 'GET',
			headers: {
				Authorization: `Bearer ${token}`,
			},
		})
			.then((response) => response.json())
			.then((data) => {
                setBooks(data.data)
                console.log(data.data)
            })
			.catch((error) => console.error('Error fetching books:', error))
	}, [])

	// Manejar la creación del curso
	const handleCreateBook = () => {
		const bookdata = { title, description }

		fetch('https://tep-back.onrender.com/api/books', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify(bookdata),
		})
			.then((response) => response.json())
			.then((data) => {
				console.log('book created:', data)
				// Lógica adicional después de crear el curso
			})
            alert('Libro creado con exito')
			.catch((error) => console.error('Error creating book:', error))
	}

	return (
		<>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', position: 'relative' }}>
        <h1>Libros existentes</h1>
			<li>
                {books.map((book)=> (
                    <p>{book.title}</p>
                    ))}
            </li>
        </Box>
            <h1>Crear libro</h1>
			<Grid
				container
				spacing={2}
				style={{
					padding: '20px',
					width: '50%',
					align: 'center',
					marginLeft: '50%',
				}}
			>
				<Grid item xs={12}>
					<h2>Libro virtual</h2>
				</Grid>
				<Grid item xs={12}>
					<TextField
						label='Titulo del libro'
                        placeholder='REAL WORLD A1 '
						variant='outlined'
						fullWidth
						value={title}
						onChange={(e) => setBookTitle(e.target.value)}
					/>
				</Grid>
				<Grid item xs={12}>
                <TextField
						label='Descripcion del libro'
                        placeholder='Dedicado para pre-junior'
						variant='outlined'
						fullWidth
						value={description}
						onChange={(e) => setBookDescription(e.target.value)}
					/>
				</Grid>
				<Grid item xs={12}>
					<Button
						variant='contained'
						color='primary'
						onClick={handleCreateBook}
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
				</Grid>
			</Grid>

		</>
	)
}

export default CreateBook
