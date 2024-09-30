import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchTeachers } from '@/Redux/Slices/teachersSlice'
import { fetchStudents } from '@/Redux/Slices/studentsSlice'
import {
	TextField,
	Button,
	Container,
	Typography,
	Alert,
	Box,
} from '@mui/material'

const ModalCreateUser = ({ role, handleClose }) => {
	const dispatch = useDispatch()

	const enrollmentDate = '19-09-2024'
	const [day, month, year] = enrollmentDate.split('-')
	const formattedDate = `${year}-${month}-${day}`
	const token = useSelector((state) => state.user.token)
	const [formStatus, setFormStatus] = useState('Cargando')
	const [formVisible, setFormVisible] = useState(true)

	const [formData, setFormData] = useState({
		firstName: '',
		lastName: '',
		email: '',
		password: '',
		phoneNumber: '',
		roleId: role,
		specialization: '',
		enrollmentDate: formattedDate,
	})

	const [roleIds, setRoleIds] = useState({})

	useEffect(() => {
		if (!token) {
			window.location.href = '/login'
			return
		}

		const fetchRoles = async () => {
			try {
				const response = await fetch(
					'https://tep-back.onrender.com/api/roles',
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					},
				)
				const { data } = await response.json()

				const rolesMap = {}
				data.forEach((role) => {
					rolesMap[role.roleName.toLowerCase()] = role._id
				})

				setRoleIds(rolesMap)
			} catch (error) {
				console.error('Error al obtener roles:', error)
			}
		}

		fetchRoles()
	}, [token])

	const handleChange = (e) => {
		const { name, value } = e.target
		setFormData({
			...formData,
			[name]: value,
		})
	}

	const handleSubmit = async (e) => {
		e.preventDefault()

		const currentDate = new Date()
		const formattedEnrollmentDate = `${currentDate.getFullYear()}/${(
			currentDate.getMonth() + 1
		)
			.toString()
			.padStart(2, '0')}/${currentDate.getDate().toString().padStart(2, '0')}`

		const selectedRoleId = roleIds[formData.roleId]
		const url =
			formData.roleId === 'teacher'
				? 'https://tep-back.onrender.com/api/teachers'
				: 'https://tep-back.onrender.com/api/students'

		const dataToSend = {
			firstName: formData.firstName,
			lastName: formData.lastName,
			email: formData.email,
			password: formData.password,
			phoneNumber: formData.phoneNumber,
			roleId: selectedRoleId,
			...(formData.roleId === 'student' && {
				enrollmentDate: formattedEnrollmentDate,
			}),
			...(formData.roleId === 'teacher' && {
				specialization: formData.specialization,
			}),
		}

		try {
			const response = await fetch(url, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify(dataToSend),
			})

			const result = await response.json()

			if (response.ok) {
				setFormStatus('success')
				setFormVisible(false)

				setTimeout((role) => {
					handleClose()
					if (role === 'teacher') {
						dispatch(fetchTeachers())
					} else {
						dispatch(fetchStudents())
					}
				}, 3000)
			} else {
				setFormStatus('error')
				console.error('Error en la respuesta del backend:', result)
			}
		} catch (error) {
			setFormStatus('error')
			console.error('Error de conexión:', error.message || error)
		}
	}

	return (
		<Container maxWidth='sm'>
			<Typography variant='h4' component='h1' gutterBottom>
				{role === 'teacher' ? 'Registro de profesor' : 'Registro de estudiante'}
			</Typography>

			{formStatus === 'success' && !formVisible && (
				<Alert severity='success'>Usuario creado con éxito</Alert>
			)}
			{formStatus === 'error' && (
				<Alert severity='error'>
					Hubo un problema, por favor inténtelo de nuevo
				</Alert>
			)}

			{formVisible && (
				<form onSubmit={handleSubmit}>
					<TextField
						label='Nombre'
						name='firstName'
						value={formData.firstName}
						onChange={handleChange}
						required
						fullWidth
						margin='normal'
					/>
					<TextField
						label='Apellido'
						name='lastName'
						value={formData.lastName}
						onChange={handleChange}
						required
						fullWidth
						margin='normal'
					/>
					<TextField
						label='Email'
						type='email'
						name='email'
						value={formData.email}
						onChange={handleChange}
						required
						fullWidth
						margin='normal'
					/>
					<TextField
						label='Contraseña'
						type='password'
						name='password'
						value={formData.password}
						onChange={handleChange}
						required
						fullWidth
						margin='normal'
					/>
					<TextField
						label='Teléfono'
						type='tel'
						name='phoneNumber'
						value={formData.phoneNumber}
						onChange={handleChange}
						required
						fullWidth
						margin='normal'
					/>
					{formData.roleId === 'teacher' && (
						<TextField
							label='Especialización'
							name='specialization'
							value={formData.specialization}
							onChange={handleChange}
							required
							fullWidth
							margin='normal'
						/>
					)}
					<Box mt={2}>
						<Button type='submit' variant='contained' color='primary' fullWidth>
							Crear usuario
						</Button>
					</Box>
				</form>
			)}
		</Container>
	)
}

export default ModalCreateUser
