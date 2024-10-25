import { useState, useEffect } from 'react'
import { TextField, Button, Box, Typography } from '@mui/material'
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
		<Box sx={{ 
      overflowY: 'auto', 
      flex: 1,
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center',
      width: {xs: '90%', md: '100%'}, 
    }}>

      <Box sx={{ mx: 'auto', width: {xs: '100%', md: '60%'}}}>
        <Typography
					sx={{
            color: '#2B3674',
						fontWeight: 'bold',
            fontSize: '20px',
            paddingLeft: '20px',
            paddingTop: '30px',
            paddingBottom: '20px',
					}}
				>
          Asignaturas existentes
        </Typography>

				{loading ? (
          <>
            <CircularProgress sx={{width: '30px', height: '30px' }}/><span>Cargando...</span>
          </>
				) : asignatures.length > 0 ? (
					<Box>
						{asignatures.map((asignature) => (
							<Box 
                key={asignature._id}
                sx={{
                  width: '100%',
                  textAlign: 'center',
                  padding: '5px',
                  marginBottom: '10px', 
                  backgroundColor: '#D9D9D9',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }} 
              >
                {asignature.asignatureName}
              </Box>
						))}
					</Box>
				) : (
					<p>No hay asignaturas disponibles</p>
				)}
			</Box>

			<Box sx={{ mx: 'auto', width: {xs: '100%', md: '60%'}, marginTop: '20px'}}>
        <Typography 
          sx={{
            paddingLeft: '20px',
            paddingTop: '30px',
            paddingBottom: '20px',
            color: '#2B3674',
          }}
        >
          Crear asignatura
        </Typography>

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
