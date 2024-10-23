import React, { useState, useEffect } from 'react'
import { TextField, Button, Box } from '@mui/material'

const CreateBook = () => {
	const [title, setBookTitle] = useState('')
	const [description, setBookDescription] = useState('')

	const [books, setBooks] = useState([])
	const [loading, setLoading] = useState(true)
	const token = localStorage.getItem('token')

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
			<Box  width={'50%'} sx={{ mx: 'auto' }}>
				<h2>Libro virtual</h2>
				<TextField
					label='Titulo del libro'
					placeholder='REAL WORLD A1 '
					variant='outlined'
					fullWidth
					value={title}
					onChange={(e) => setBookTitle(e.target.value)}
				/>
				<TextField
					label='Descripcion del libro'
					placeholder='Dedicado para pre-junior'
					variant='outlined'
					fullWidth
					value={description}
					onChange={(e) => setBookDescription(e.target.value)}
					sx={{ my: 2 }}
				/>
				<Box sx={{display:'flex',justifyContent:'center'}}>
				<Button
					variant='contained'
					color='primary'
					onClick={handleCreateBook}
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

export default CreateBook
