import React, { useEffect, useState } from 'react';
import { TextField, Button, Box, TableContainer, Table, TableHead, TableRow, TableCell, Typography, TableBody, Modal } from '@mui/material';

import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { useGetBooksQuery, usePostBooksMutation,usePatchBooksMutation, useDeleteBooksMutation, useGetByIdQuery } from '@/Redux/Slices/bookSliceApi';
import { useParams } from 'react-router-dom';



const CreateBook = () => {
	const [title, setBookTitle] = useState('');
	const [description, setBookDescription] = useState('');

	const [open, setOpen] = useState(false);
	const [selectedBookId, setSelectedBookId] = useState(null);
	const handleOpen = (id) => {
		setSelectedBookId(id);
		setOpen(true);
	}
	const handleClose = () => {
		setOpen(false)
		setBookTitle('')
		setBookDescription('')
	};

	const { _id: id } = useParams()
	// Hook para obtener libros
	const { data: books, isLoading, error, refetch } = useGetBooksQuery();

	const { data: selectedBook } = useGetByIdQuery(selectedBookId);
	
	console.log(books)

	// Hook para crear libros

	const [postBook] = usePostBooksMutation();
	const [patchBook] =usePatchBooksMutation();
	const [deleteBook] = useDeleteBooksMutation();

	const handleCreateBook = () => {
		const newBook = { title, description };
		postBook(newBook)
			.unwrap()
			.then(() => {
				alert('Libro creado con éxito');
				setBookTitle('');
				setBookDescription('');
				refetch();
			})
		error && alert('Error al crear el libro');
	};

	const handleEditBook = (id) => {
		const book = { _id : selectedBookId, title, description };
		patchBook(book)
			.unwrap()
			.then(() => {
				alert('Libro actualizado con exito');
				handleClose();
				refetch();
			})
			.catch((error) => {
				alert('Error al actualizar el libro');
				console.error('Error updating book:', error);
			})
	}

	useEffect(() => {
		if (selectedBook) {
			setBookTitle(selectedBook.title);
			setBookDescription(selectedBook.description);
		}
		console.log('title:', title)
		console.log('description:', description)
	}, [selectedBook]);
	const ModalEditBook = (id) => {
		return (
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
				
			>
				<Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', boxShadow: 24, p: 6 }}>	
					<Typography id='modal-modal-title' variant='h6' component='h2'>
						Editar Libro
					</Typography>
					<Typography id='modal-modal-description' sx={{ mt: 2 }}>
						<TextField
							fullWidth
							label='Título'
							value={title}
							onChange={(e) => setBookTitle(e.target.value)}
						/>
						<TextField
							fullWidth
							label='Descripción'
							value={description}
							onChange={(e) => setBookDescription(e.target.value)}
						/>
					</Typography>
					<Button
						variant='contained'
						color='primary'
						onClick={handleEditBook}
					>
						<EditIcon />
						Actualizar Libro
					</Button>
				</Box>
			</Modal>
		)
	}

	const handleDeleteBook = (id) => {
		deleteBook(id)
			.unwrap()
			.then(() => {
				alert('Libro eliminado con exito');
				refetch();
			})
			.catch((error) => {
				alert('Error al eliminar el libro');
				console.error('Error deleting book:', error);
			})
			}
	
	return (
		<Box
			width={'100vw'}
			height={'100vh'}
			sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
		>

			<TableContainer
				sx={{
					width: { xs: '100%', md: '60%' },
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
									Book name
								</Typography>
							</TableCell>

							<TableCell align='left'>
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
									Created at
								</Typography>
							</TableCell>
							<TableCell align='left'>
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
									Book Description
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
						{books ? (
							books.map((book) => (
								<TableRow
									key={book._id}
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
										{book.title}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{new Date(book.created_at).toLocaleDateString()}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{book.description}
									</TableCell>

									<TableCell align='left' sx={{ color: '#164773' }}>
										{
											<Button onClick={() => handleOpen(book._id)}>
												{<EditIcon />}
											</Button>
										}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{
											<Button onClick={() => handleDeleteBook(id)}>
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
					<Button variant="contained" color="primary" onClick={handleCreateBook} fullWidth>
						Crear libro
					</Button>
					<Button variant="outlined" color="secondary" style={{ marginLeft: '10px' }}>
						Cancelar
					</Button>
				</Box>
			</Box>

			<ModalEditBook id={id} />
		</Box>
	);
};

export default CreateBook;
