import React, { useState, useEffect } from 'react'
import { TextField, Grid, Button, Box } from '@mui/material'

// Componente de creación de curso
const CreateAsignature = () => {
	const [asignatureName, setAsignatureName] = useState('')

	const [asignatures, setAsignatures] = useState({})

	const token = localStorage.getItem('token')

	// Traer los libros
	useEffect(() => {
		fetch('https://tep-back.onrender.com/api/asignatures', {
            method: 'GET',
			headers: {
				Authorization: `Bearer ${token}`,
			},
		})
			.then((response) => response.json())
			.then((data) => {
                setAsignatures(data)
                console.log(data)
            })
			.catch((error) => console.error('Error fetching asignatures:', error))
	}, [])

	// Manejar la creación del curso
	const handleCreateAsignature = () => {
		const asignaturedata = { asignatureName }

		fetch('https://tep-back.onrender.com/api/asignatures', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify(asignaturedata),
		})
			.then((response) => response.json())
			.then((data) => {
				console.log('asignature created:', data)
				// Lógica adicional después de crear el curso
			})
            alert('asignatura creada con exito')
			.catch((error) => console.error('Error creating asignature:', error))
	}

	return (
		<>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', position: 'relative', color: 'black' }}>
        <h1>asignaturas existentes</h1>
			<li>
                {asignatures && Object.keys(asignatures).map((asignature)=> (
                    <p>{asignature.asignatureName}</p>
                    ))}
            </li>
        </Box>
            <h1>Crear asignatura</h1>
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
						label='Nombre de la asignatura'
                        placeholder='Pre junior'
						variant='outlined'
						fullWidth
						value={asignatureName}
						onChange={(e) => setAsignatureName(e.target.value)}
					/>
				</Grid>
				<Grid item xs={12}>
					<Button
						variant='contained'
						color='primary'
						onClick={handleCreateAsignature}
					>
						Crear asignatura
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

export default CreateAsignature
