import React, { useEffect, useState } from 'react';
import { TextField, Button, Box, TableContainer, Table, TableHead, TableRow, TableCell, Typography, TableBody, Modal } from '@mui/material';

import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useGetBooksQuery, usePostBooksMutation, usePatchBooksMutation, useDeleteBooksMutation, useGetByIdQuery } from '@/Redux/Slices/bookSliceApi';

const CreateBook = () => {
	const [title, setBookTitle] = useState('');
	const [description, setBookDescription] = useState('');
	const [filterValue, setFilterValue] = useState('')

	const [open, setOpen] = useState(false);
	const [selectedBookId, setSelectedBookId] = useState(null);

	// Hook para obtener libros
	const { data: books, error, refetch, isLoading: loading } = useGetBooksQuery();
	
	const { data: selectedBook, isLoading } = useGetByIdQuery(selectedBookId, { skip: !selectedBookId });

	const [postBook] = usePostBooksMutation();
	const [patchBook] = usePatchBooksMutation();
	const [deleteBook] = useDeleteBooksMutation();

	// Inicializa los valores cuando el modal se abre y `selectedBook` está disponible
	useEffect(() => {
		if ( open && selectedBookId && selectedBook) {
			if (isLoading) {
				console.log('Loading...');
			}
			setBookTitle(selectedBook.title);
			setBookDescription(selectedBook.description);
		} else if (open && !selectedBookId) {
			// Si es creación, resetea los valores
			setBookTitle('');
			setBookDescription('');
		}
	}, [open, selectedBookId, selectedBook, isLoading]);

	const handleOpen = (_id = null) => {
		setSelectedBookId(_id);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setSelectedBookId(null);
	};

	const handleSaveBook = () => {
		if (selectedBookId) {
			const book = { _id: selectedBookId, title, description };
			patchBook(book)
				.unwrap()
				.then(() => {
					alert('Libro actualizado con éxito');
					handleClose();
					refetch();
					
				})
				.catch((error) => {
					alert('Error al actualizar el libro');
					console.error('Error updating book:', error);
				});
		} else {
			const newBook = { title, description };
			postBook(newBook)
				.unwrap()
				.then(() => {
					alert('Libro creado con éxito');
					handleClose();
					refetch();
				})
				.catch((error) => {
					alert('Error al crear el libro');
					console.error('Error creating book:', error);
				});
		}
	};

	const handleDeleteBook = (id) => {
		
		deleteBook(id)
			.unwrap()
			.then(() => {
				alert('Libro eliminado con éxito');
				refetch();
			})
			.catch((error) => {
				alert('Error al eliminar el libro');
				console.error('Error deleting book:', error);
			});
	};

	const ModalBook = () => {
		return (
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby="modal-modal-title"
				aria-describedby="modal-modal-description"
			>
				<Box
				align="center"
					sx={{
						position: 'absolute',
						top: '50%',
						left: '50%',
						transform: 'translate(-50%, -50%)',
						width: 400,
						bgcolor: 'background.paper',
						boxShadow: 24,
						p: 6,
					}}
				>
					<Typography id="modal-modal-title" variant="h6" component="h2">
						{selectedBookId ? 'Editar Libro' : 'Crear Nuevo Libro'}
					</Typography>
					<TextField
						fullWidth
						label="Título"
						value={isLoading ? 'Cargando...' : title}
						onChange={(e) => setBookTitle(e.target.value)}
						margin="normal"
					/>
					<TextField
						fullWidth
						label="Descripción"
						value={isLoading ? 'Cargando...' : description}
						onChange={(e) => setBookDescription(e.target.value)}
						margin="normal"
					/>
					<Button
						variant="contained"
						color="primary"
						onClick={handleSaveBook}
						sx={{ mt: 2 }}
					>
						{selectedBookId ? 'Actualizar Libro' : 'Crear Libro'}
					</Button>
				</Box>
			</Modal>
		);
	};

	useEffect(() => {
		if (books?.length < 1) {
			console.log('No hay libros');
		}
		if (books?.length > 0) {
			console.log('Hay libros');
		}
	}, [books]);

	const filteredBooks = (Array.isArray(books) ? books : []).filter(
		(book) => {
			const matchesFilterValue = Object.keys(book).some(
				(key) =>
					typeof book[key] === 'string' &&
					book[key].toLowerCase().includes(filterValue.toLowerCase()),
			)

			return matchesFilterValue
		},
	)

	return (
		<Box>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin:2 }}>
				<Typography sx={{ fontWeight: 'bold', color: 'gray', fontSize: '1.5rem' }}>Listado de libros</Typography>
				<TextField
							fullWidth
							type='text'
							placeholder='Buscar'
							value={filterValue}
							onChange={(e) => setFilterValue(e.target.value)}
							sx={{ maxWidth: '300px', height: '50px', paddingRight: 6 }}
						/>
				<Button onClick={() => handleOpen()}>Agregar libro</Button>
			</Box>
			{(filteredBooks?.length === 0) ? (
				<Typography align='center' sx={{ fontWeight: 'bold', color: '#164773', fontSize: '1.5rem', my: '2rem' }}>No hay libros registrados</Typography>
			) : (
				
					
				
				<TableContainer
				sx={{
					width: { xs: '100%', md: '100%' },
					borderRadius: '8px',
					boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
					backgroundColor: '#f9fafc',
					mb: 4,
				}}
			>
				<Table aria-label="styled table">
					<TableHead>
						<TableRow sx={{ backgroundColor: '#f1f3f5' }}>
							<TableCell>
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>Book name</Typography>
							</TableCell>
							<TableCell align="left">
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>Created at</Typography>
							</TableCell>
							<TableCell align="left">
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>Book Description</Typography>
							</TableCell>
							<TableCell align="left">
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>Editar</Typography>
							</TableCell>
							<TableCell align="left">
								<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>Borrar</Typography>
							</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{filteredBooks?.length >= 0 ? (
							filteredBooks.map((book) => (
								<TableRow
									key={book._id}
									sx={{
										'&:last-child td, &:last-child th': { border: 0 },
										'&:hover': { backgroundColor: '#eef2f7' },
									}}
								>
									<TableCell component="th" scope="row" sx={{ color: '#164773' }}>
										{book.title}
									</TableCell>
									<TableCell align="left" sx={{ color: '#164773' }}>
										{new Date(book.created_at).toLocaleDateString()}
									</TableCell>
									<TableCell align="left" sx={{ color: '#164773' }}>
										{book.description}
									</TableCell>
									<TableCell align="left" sx={{ color: '#164773' }}>
										<Button onClick={() => {isLoading? 'Cargando...' : handleEditBook(book._id)}}>
											<EditIcon />
										</Button>
									</TableCell>
									<TableCell align="left" sx={{ color: '#164773' }}>
										<Button onClick={() => handleDeleteBook(book._id)}>
											<DeleteIcon />
										</Button>
									</TableCell>
								</TableRow>
							))
						)  : (
							<TableRow>
								<TableCell colSpan={5} align="center">
									<Typography>No hay libros</Typography>
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</TableContainer>
			)}

			{ModalBook()}
		</Box>
	);
};

export default CreateBook;
