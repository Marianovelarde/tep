import React, { useState, useEffect } from 'react'
import { TextField, Grid, Button, Box } from '@mui/material'
import { CircularProgress } from '@mui/material';

const CreateAsignature = () => {
	const [asignatureName, setAsignatureName] = useState('')

	const [asignatures, setAsignatures] = useState({})
	const [loading, setLoading] = useState(true);
	const token = localStorage.getItem('token')

	useEffect(() => {
		fetch('https://tep-back.onrender.com/api/asignatures', {
			method: 'GET',
			headers: {
				Authorization: `Bearer ${token}`,
			},
		})
			.then((response) => response.json())
			.then((data) => {
				setAsignatures(data.data)
				setLoading(false)
				console.log(data.data)
			})
			.catch((error) => console.error('Error fetching asignatures:', error))
		setLoading(false);
	}, [token])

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
				alert('asignatura creada con exito')
			})
			.catch((error) => console.error('Error creating asignature:', error))
	}

	return (
		<Box width={'100vw'} height={'100vh'} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>

			<Box>
				<h1>Asignaturas existentes</h1>

				{loading ? (
					<p>Cargando...</p>
				) : asignatures.length > 0 ? (
					<ul>
						{asignatures.map((asignature) => (
							<li style={{ marginBottom: '10px' }} key={asignature._id}>{asignature.asignatureName}</li>
						))}
					</ul>
				) : (
					<p>No hay asignaturas disponibles</p>
				)}
			</Box>

			<Box width={'50%'} sx={{ mx: 'auto' }}>
				<h1>Crear asignatura</h1>

				<TextField
					label='Nombre de la asignatura'
					placeholder='Pre junior'
					variant='outlined'
					fullWidth
					value={asignatureName}
					onChange={(e) => setAsignatureName(e.target.value)}

				/>
				<Box sx={{ display: 'flex', justifyContent: 'center'}}>
				<Button
					variant='contained'
					color='primary'
					onClick={handleCreateAsignature}
					fullWidth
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
				</Box>
			</Box>
		</Box>
	)
}

export default CreateAsignature
