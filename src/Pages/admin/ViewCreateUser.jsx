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
	} from '@mui/material'
// import CloseIcon from '@mui/icons-material/Close';

// const ViewCreateUser = ({ role, handleClose }) => {
const ViewCreateUser = ({ role }) => {
	const dispatch = useDispatch()

	const enrollmentDate = '19-09-2024'
	const [day, month, year] = enrollmentDate.split('-')
	const formattedDate = `${year}-${month}-${day}`
	const token = useSelector((state) => state.user.token)
	const [formStatus, setFormStatus] = useState('Cargando...')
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
  const [errors, setErrors] = useState({});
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

  const validateCorrect = () => {
    let tempErrors = {};
    if (formData.firstName.trim() === '') tempErrors.firstName = 'El nombre es requerido';
    if (formData.lastName.trim() === '') tempErrors.lastName = 'El apellido es requerido';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() === '') {
      tempErrors.email = 'El email es requerido';
    } else if (!emailRegex.test(formData.email.trim())) {
      tempErrors.email = 'Ingrese un correo válido';
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (formData.password.trim() === '') {
      tempErrors.password = 'La contraseña es requerida';
    } else if (!passwordRegex.test(formData.password)) {
      tempErrors.password = 'La contraseña debe tener al menos 8 caracteres, incluir una minúscula, una mayúscula, un número y un carácter especial';
    }
    if (formData.phoneNumber.trim() === '') tempErrors.phoneNumber = 'El teléfono es requerido';
    if (formData.roleId === 'teacher' && !formData.specialization) {
      tempErrors.specialization = 'La especialización es requerida';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length !== 0;
  };
	const handleSubmit = async (e) => {
		e.preventDefault()
    console.log('validate()', validateCorrect())
    // validacion
    if (!validateCorrect()) return;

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
					// handleClose()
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
		<Container position='relative'
    sx={{ 
        paddingLeft: '20px',
        display: 'flex',
          marginRight: 2,
          justifyContent: 'space-between',
          alignItems: 'center',
        marginBottom: '40px',

      }}
    >
      {/* <CloseIcon 
        sx={{ 
          position: 'absolute', 
          top: '10px', 
          right: '10px', 
          cursor: 'pointer', 
          zIndex: 10,           
        }}
        onClick={handleClose} 
      /> */}
      <Typography
        sx={{
          color: '#2B3674',
          fontWeight: 'bold',
          fontSize: {xs: '18px', sm: '20px'},
          
        }}
        >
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
				<form onSubmit={handleSubmit} >
					<TextField
            size='small'
						label='Nombre'
						name='firstName'
						value={formData.firstName}
						onChange={handleChange}
						// required
						fullWidth
            error={Boolean(errors.firstName)}
            helperText={errors.firstName}
						sx={{ marginY: errors.firstName ? '0.5rem' : '1rem' }}
					/>
					<TextField
            size='small'
						label='Apellido'
						name='lastName'
						value={formData.lastName}
						onChange={handleChange}
						// required
						fullWidth
						sx={{ marginY: errors.lastName ? '0.5rem' : '1rem' }}
            error={Boolean(errors.lastName)}
            helperText={errors.lastName}
					/>
					<TextField
            size='small'
						label='Email'
						type='email'
						name='email'
						value={formData.email}
						onChange={handleChange}
						// required
						fullWidth
						sx={{ marginY: errors.email ? '0.5rem' : '1rem' }}
            error={Boolean(errors.email)}
            helperText={errors.email}
					/>
					<TextField
            size='small'
						label='Contraseña'
						type='password'
						name='password'
						value={formData.password}
						onChange={handleChange}
						// required
						fullWidth
						sx={{ marginY: errors.password ? '0.5rem' : '1rem' }}
            error={Boolean(errors.password)}
            helperText={errors.password}
					/>
					<TextField
            size='small'
						label='Teléfono'
						type='tel'
						name='phoneNumber'
						value={formData.phoneNumber}
						onChange={handleChange}
						// required
						fullWidth
						sx={{ marginY: errors.phoneNumber !== 0 ? '0.5rem' : '1rem' }}
            error={Boolean(errors.phoneNumber)}
            helperText={errors.phoneNumber}
					/>
					{formData.roleId === 'teacher' && (
						<TextField
              size='small'
							label='Especialización'
							name='specialization'
							value={formData.specialization}
							onChange={handleChange}
							// required
							fullWidth
							sx={{ marginY: errors.specialization !== 0 ? '0.5rem' : '1rem' }}
              error={Boolean(errors.specialization)}
              helperText={errors.specialization}
						/>
					)}
          <Button type='submit' variant='contained' color='primary'
            sx={{
              width:  Object.keys(errors).length !== 0 ? '100%' : '85%',
              position: Object.keys(errors).length !== 0 ? 'static' : 'absolute',
              bottom: Object.keys(errors).length !== 0 ? 'unset' : '10px',
              left: Object.keys(errors).length !== 0 ? 0 : '50%',
              transform: Object.keys(errors).length !== 0 ? 'translateX(0)' : 'translateX(-50%)',
            }}
          >
            Crear usuario
          </Button>
				</form>
			)}
		</Container>
	)
}

export default ViewCreateUser
