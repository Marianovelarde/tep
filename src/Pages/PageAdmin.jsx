import { useState, useEffect } from 'react'

const Admin = () => {
	const enrollmentDate = '19-09-2024'
	const [day, month, year] = enrollmentDate.split('-')
	const formattedDate = `${year}-${month}-${day}`

	const [formData, setFormData] = useState({
		firstName: '',
		lastName: '',
		email: '',
		password: '',
		phoneNumber: '',
		roleId: '',
		specialization: '',
		enrollmentDate: formattedDate,
	})
	const [token, setToken] = useState('')
	const [roleIds, setRoleIds] = useState({})
	const [users, setUsers] = useState([])

	useEffect(() => {
		const storedToken = localStorage.getItem('token')
		if (storedToken) {
			setToken(storedToken)
		} else {
			window.location.href = '/login'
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
		console.log('roleIds:', roleIds)
		console.log('formData.roleId:', formData.roleId)

		const selectedRoleId = roleIds[formData.roleId]
		console.log('selectedRoleId:', selectedRoleId)

		const url =
			formData.roleId === 'teacher'
				? 'https://tep-back.onrender.com/api/teachers'
				: 'https://tep-back.onrender.com/api/students'

		const formattedEnrollmentDate = '19-09-2024'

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

		console.log('Datos a enviar:', dataToSend)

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
				console.log('Respuesta exitosa del backend:', result)
				setFormData({
					firstName: '',
					lastName: '',
					email: '',
					password: '',
					phoneNumber: '',
					roleId: '',
					specialization: '',
					enrollmentDate: '',
				})
			} else {
				console.error('Error en la respuesta del backend:', result)
			}
		} catch (error) {
			console.error('Error de conexión:', error.message || error)
		}
	}

	const fetchStudents = async () => {
		try {
			const response = await fetch(
				'https://tep-back.onrender.com/api/students',
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				},
			)

			if (!response.ok) {
				if (response.status === 404) {
					console.error('No se encontraron estudiantes.')
				} else if (response.status === 401) {
					console.error('No autorizado. Por favor, verifica tu token.')
				} else {
					const errorData = await response.json()
					console.error(
						'Error en la respuesta del backend:',
						errorData.message || 'Error desconocido.',
					)
				}
				return
			}

			const data = await response.json()
			setUsers(data)
			console.log('Estudiantes:', data)
		} catch (error) {
			console.error('Error al obtener estudiantes:', error.message || error)
		}
	}

	const fetchTeachers = async () => {
		try {
			const response = await fetch(
				'https://tep-back.onrender.com/api/teachers',
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				},
			)
			if (!response.ok) {
				console.error('Error al obtener profesores:', await response.text())
				return
			}
			const data = await response.json()
			setUsers(data)
			console.log('Profesores:', data)
		} catch (error) {
			console.error('Error al obtener profesores:', error)
		}
	}

	return (
		<div>
			<h1>Creación de usuarios</h1>
			<form onSubmit={handleSubmit}>
				<div>
					<label>Nombre:</label>
					<input
						type='text'
						name='firstName'
						value={formData.firstName}
						onChange={handleChange}
						required
					/>
				</div>
				<div>
					<label>Apellido:</label>
					<input
						type='text'
						name='lastName'
						value={formData.lastName}
						onChange={handleChange}
						required
					/>
				</div>
				<div>
					<label>Email:</label>
					<input
						type='email'
						name='email'
						value={formData.email}
						onChange={handleChange}
						required
					/>
				</div>
				<div>
					<label>Contraseña:</label>
					<input
						type='password'
						name='password'
						value={formData.password}
						onChange={handleChange}
						required
					/>
				</div>
				<div>
					<label>Teléfono:</label>
					<input
						type='tel'
						name='phoneNumber'
						value={formData.phoneNumber}
						onChange={handleChange}
						required
					/>
				</div>
				<div>
					<label>Rol:</label>
					<select
						name='roleId'
						value={formData.roleId}
						onChange={handleChange}
						required
					>
						<option value=''>Selecciona el rol</option>
						<option value='teacher'>Profesor</option>
						<option value='student'>Estudiante</option>
					</select>
				</div>
				{formData.roleId === 'teacher' && (
					<div>
						<label>Especialización:</label>
						<input
							type='text'
							name='specialization'
							value={formData.specialization}
							onChange={handleChange}
							required
						/>
					</div>
				)}
				{formData.roleId === 'student' && (
					<div>
						<label>Fecha de Inscripción:</label>
						<input
							type='date'
							name='enrollmentDate'
							value={formData.enrollmentDate}
							onChange={handleChange}
							required
						/>
					</div>
				)}
				<button type='submit'>Crear usuario</button>
			</form>
			<div>
				<button onClick={fetchStudents}>Ver Estudiantes</button>
				<button onClick={fetchTeachers}>Ver Profesores</button>
			</div>
			<div>
				<h2>Usuarios:</h2>
				<ul>
					{Array.isArray(users) &&
						users.map((user) => (
							<li key={user.id}>
								{user.firstName} {user.lastName} - {user.roleId}
							</li>
						))}
				</ul>
			</div>
		</div>
	)
}

export default Admin
