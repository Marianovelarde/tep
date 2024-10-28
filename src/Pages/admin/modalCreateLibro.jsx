import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import { useGetBooksQuery, usePostBookMutation } from '@/Redux/Slices/bookSliceApi';

const CreateBook = () => {
	const [title, setBookTitle] = useState('');
	const [description, setBookDescription] = useState('');

	// Hook para obtener libros
	const { data: books, isLoading, error, refetch } = useGetBooksQuery();

	console.log(books)

	// Hook para crear libros

	const [postBook] = usePostBookMutation();

	const handleCreateBook = () => {
		const bookData = { title, description };
		postBook(bookData)
			.unwrap()
			.then(() => {
				alert('Libro creado con éxito');
				setBookTitle('');
				setBookDescription('');
				refetch();
			})
			error && alert('Error al crear el libro');
	};

	return (
		<Box
			width={'100vw'}
			height={'100vh'}
			sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
		>
			<Box>
				<h1>Libros existentes</h1>
				{isLoading ? (
					<p>Loading...</p>
				) : books?.length ? (
					<ul>
						{books.map((book) => (
							<li key={book._id}>{book.title}</li>
						))}
					</ul>
				) : (
					<p>No hay libros disponibles</p>
				)}
			</Box>

			<Box width={'50%'} sx={{ mx: 'auto' }}>
				<h1>Crear libro</h1>
				<TextField
					label="Título del libro"
					placeholder="REAL WORLD A1"
					variant="outlined"
					fullWidth
					value={title}
					onChange={(e) => setBookTitle(e.target.value)}
				/>
				<TextField
					label="Descripción del libro"
					placeholder="Dedicado para pre-junior"
					variant="outlined"
					fullWidth
					value={description}
					onChange={(e) => setBookDescription(e.target.value)}
					sx={{ my: 2 }}
				/>
				<Box sx={{ display: 'flex', justifyContent: 'center' }}>
					<Button variant="contained" color="primary" onClick={handleCreateBook()} fullWidth>
						Crear libro
					</Button>
					<Button variant="outlined" color="secondary" style={{ marginLeft: '10px' }}>
						Cancelar
					</Button>
				</Box>
			</Box>
		</Box>
	);
};

export default CreateBook;
