import React, { useState, useEffect } from 'react'
import { TextField, Grid, Button, Box } from '@mui/material'

// Componente de creación de curso
const CreateBook = () => {
	const [title, setBookTitle] = useState('')
	const [description, setBookDescription] = useState('')

	const [books, setBooks] = useState([])
	const [loading, setLoading] = useState(true)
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
				setLoading(false)
				console.log(data.data)
			})
			.catch((error) => console.error('Error fetching books:', error))
			setLoading(false)
	}, [token])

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
		<Box width={'100vw'} height={'100vh'} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}> 
			<Box>
				<h1>Libros existentes</h1>
				{loading ? (
					<p>Loading...</p>
				) : books.length === 0 ? (
					<p>No hay libros</p>
				) : (
					books.map((book) => (
						<p>{book.title}</p>
					))
				)}
			</Box>
			<h1>Crear libro</h1>
			<Box>
				<Box>
					<h2>Libro virtual</h2>
				</Box>
				<Box>
					<TextField
						label='Titulo del libro'
						placeholder='REAL WORLD A1 '
						variant='outlined'
						fullWidth
						value={title}
						onChange={(e) => setBookTitle(e.target.value)}
					/>
				</Box>
				<Box>
					<TextField
						label='Descripcion del libro'
						placeholder='Dedicado para pre-junior'
						variant='outlined'
						fullWidth
						value={description}
						onChange={(e) => setBookDescription(e.target.value)}
						sx={{ my: 2}}
					/>
				</Box>
				<Box>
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
				</Box>
			</Box>

		</Box>
	)
}

export default CreateBook
