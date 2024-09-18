import React from 'react'

import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import {
	Box,
	Grid,
	Typography,
	TextField,
	Button,
	Avatar,
	Select,
	MenuItem,
	FormControl,
	IconButton,
} from '@mui/material'

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import EditIcon from '@mui/icons-material/Edit'

export default function FormSettings({ countries }) {
	// =========================================================
	// Manejo de formulario
	// =========================================================
	const [formData, setFormData] = React.useState({
		username: '',
		email: '',
		phoneNumber: '',
		fax: '',
		address: '',
		country: '',
		city: '',
		state: '',
		profilePicture: '/default-profile.png',
	})

	const handleChange = (event) => {
		const { name, value } = event.target
		setFormData((prevData) => ({
			...prevData,
			[name]: value,
		}))
	}

	const handleProfilePictureChange = (event) => {
		const file = event.target.files[0]
		if (file) {
			const reader = new FileReader()
			reader.onload = () => {
				setFormData((prevData) => ({
					...prevData,
					profilePicture: reader.result,
				}))
			}
			reader.readAsDataURL(file)
		}
	}

	const handleSubmit = (event) => {
		event.preventDefault()
		// =========================================================
		// Borrar log cuando el componente este listo.
		// =========================================================
		console.log('Datos del formulario:', formData)
		alert('Los cambios han sido guardados.')
	}

	// =========================================================
	// Estado de países
	// =========================================================
	const [selectedCountry, setSelectedCountry] = React.useState('')

	const handleCountryChange = (event) => {
		setSelectedCountry(event.target.value)
	}

	// =========================================================
	// Beackpoint en constantes: Solo para Desktop
	// =========================================================
	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

	return (
		<Box sx={{ padding: '20px' }}>
			{/* Segunda Sección: Formulario */}
			<Box component='form' onSubmit={handleSubmit}>
				<Typography
					sx={{
						fontSize: '20px',
						fontWeight: '600',
						marginBottom: '20px',
						lineHeight: '22px',
						textAlign: 'center',
					}}
					variant='h6'
				>
					Profile Picture
				</Typography>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'center',
						marginBottom: '20px',
						textAlign: 'center',
						position: 'relative',
					}}
				>
					<Avatar
						sx={{ width: 100, height: 100 }}
						src={formData.profilePicture}
					/>
					<Box
						sx={{
							width: 28,
							height: 28,
							backgroundColor: '#D9D9D9',
							borderRadius: '50%',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							position: 'absolute',
							transform: 'translate(50%, 50%)',
							mt: 8,
							ml: 4,
						}}
					>
						<IconButton
							aria-label='upload picture'
							component='label'
							sx={{ padding: 0 }}
						>
							<input
								type='file'
								accept='image/*'
								hidden
								onChange={handleProfilePictureChange}
							/>
							<EditIcon sx={{ width: 15, height: 15 }} />
						</IconButton>
					</Box>
				</Box>

				<Typography
					sx={{
						fontSize: '16px',
						fontWeight: '600',
						marginBottom: '20px',
						lineHeight: '22px',
						textAlign: 'center',
					}}
					variant='h6'
				>
					Nombre de usuario
				</Typography>
				<Typography
					sx={{
						fontSize: '14px',
						fontWeight: '400',
						marginBottom: '20px',
						lineHeight: '19px',
						textAlign: 'center',
					}}
					variant='h6'
				>
					Estudiante
				</Typography>
				<Grid
					container
					spacing={isDesktop ? 2 : 2}
					sx={{ display: 'flex', justifyContent: 'center' }}
				>
					<Grid item xs={12} sm={5}>
						<Box sx={{ width: isDesktop ? '299px' : '100%', margin: '0 auto' }}>
							<Typography
								sx={{
									fontSize: '14px',
									fontWeight: '400',
									lineHeight: '22px',
									marginBottom: '5px',
								}}
							>
								Username
							</Typography>
							<TextField
								fullWidth
								variant='outlined'
								placeholder='Sam'
								name='username'
								value={formData.username}
								onChange={handleChange}
								sx={{
									backgroundColor: '#FFFFFF',
									color: '#858585',
									borderRadius: '8px',
								//	borderRadius: '8px',
									width: isDesktop ? '299px' : '100%',
									'& .MuiOutlinedInput-root': {
										'& fieldset': {
											border: 'none',
										},
										'&:hover fieldset': {
											border: 'none',
										},
										'&.Mui-focused fieldset': {
											border: 'none',
										},
									},
								}}
							/>
						</Box>
					</Grid>
					<Grid item xs={12} sm={5}>
						<Box sx={{ width: isDesktop ? '299px' : '100%', margin: '0 auto' }}>
							<Typography
								sx={{
									fontSize: '14px',
									fontWeight: '400',
									marginBottom: '5px',
								}}
							>
								Email address
							</Typography>
							<TextField
								fullWidth
								variant='outlined'
								placeholder='xyz@gmail.com'
								name='email'
								value={formData.email}
								onChange={handleChange}
								sx={{
									backgroundColor: '#FFFFFF',
									color: '#858585',
									borderRadius: '8px',
								//	borderRadius: '8px',
									width: isDesktop ? '299px' : '100%',
									'& .MuiOutlinedInput-root': {
										'& fieldset': {
											border: 'none',
										},
										'&:hover fieldset': {
											border: 'none',
										},
										'&.Mui-focused fieldset': {
											border: 'none',
										},
									},
								}}
							/>
						</Box>
					</Grid>
					<Grid item xs={12} sm={5}>
						<Box sx={{ width: isDesktop ? '299px' : '100%', margin: '0 auto' }}>
							<Typography
								sx={{
									fontSize: '14px',
									fontWeight: '400',
									marginBottom: '5px',
								}}
							>
								Phone Number
							</Typography>
							<TextField
								fullWidth
								variant='outlined'
								placeholder='123-098-345-09'
								name='phoneNumber'
								value={formData.phoneNumber}
								onChange={handleChange}
								sx={{
									backgroundColor: '#FFFFFF',
									color: '#858585',
									borderRadius: '8px',
							//		borderRadius: '8px',
									width: isDesktop ? '299px' : '100%',
									'& .MuiOutlinedInput-root': {
										'& fieldset': {
											border: 'none',
										},
										'&:hover fieldset': {
											border: 'none',
										},
										'&.Mui-focused fieldset': {
											border: 'none',
										},
									},
								}}
							/>
						</Box>
					</Grid>
					<Grid item xs={12} sm={5}>
						<Box sx={{ width: isDesktop ? '299px' : '100%', margin: '0 auto' }}>
							<Typography
								sx={{
									fontSize: '14px',
									fontWeight: '400',
									marginBottom: '5px',
								}}
							>
								Fax
							</Typography>
							<TextField
								fullWidth
								variant='outlined'
								placeholder='1238'
								name='fax'
								value={formData.fax}
								onChange={handleChange}
								sx={{
									backgroundColor: '#FFFFFF',
									color: '#858585',
									borderRadius: '8px',
								//	borderRadius: '8px',
									width: isDesktop ? '299px' : '100%',
									'& .MuiOutlinedInput-root': {
										'& fieldset': {
											border: 'none',
										},
										'&:hover fieldset': {
											border: 'none',
										},
										'&.Mui-focused fieldset': {
											border: 'none',
										},
									},
								}}
							/>
						</Box>
					</Grid>
					<Grid item xs={12} sm={5}>
						<Box sx={{ width: isDesktop ? '299px' : '100%', margin: '0 auto' }}>
							<Typography
								sx={{
									fontSize: '14px',
									fontWeight: '400',
									marginBottom: '5px',
								}}
							>
								Address
							</Typography>
							<TextField
								fullWidth
								variant='outlined'
								placeholder='xyz'
								name='address'
								value={formData.address}
								onChange={handleChange}
								sx={{
									backgroundColor: '#FFFFFF',
									color: '#858585',
									borderRadius: '8px',
								//	borderRadius: '8px',
									width: isDesktop ? '299px' : '100%',
									'& .MuiOutlinedInput-root': {
										'& fieldset': {
											border: 'none',
										},
										'&:hover fieldset': {
											border: 'none',
										},
										'&.Mui-focused fieldset': {
											border: 'none',
										},
									},
								}}
							/>
						</Box>
					</Grid>
					<Grid item xs={12} sm={5}>
						<Box sx={{ width: isDesktop ? '299px' : '100%', margin: '0 auto' }}>
							<Typography
								sx={{
									fontSize: '14px',
									fontWeight: '400',
									marginBottom: '5px',
								}}
							>
								Country
							</Typography>
							<FormControl
								fullWidth
								variant='outlined'
								sx={{
									backgroundColor: '#FFFFFF',
									borderRadius: '8px',
									'& .MuiOutlinedInput-root': {
										'& fieldset': {
											border: 'none',
										},
										'&:hover fieldset': {
											border: 'none',
										},
										'&.Mui-focused fieldset': {
											border: 'none',
										},
									},
								}}
							>
								<Select
									name='country'
									value={formData.country}
									onChange={handleChange}
									IconComponent={KeyboardArrowDownIcon}
								>
									{countries.map((country) => (
										<MenuItem key={country} value={country}>
											{country}
										</MenuItem>
									))}
								</Select>
							</FormControl>
						</Box>
					</Grid>
					<Grid item xs={12} sm={5}>
						<Box sx={{ width: isDesktop ? '299px' : '100%', margin: '0 auto' }}>
							<Typography
								sx={{
									fontSize: '14px',
									fontWeight: '400',
									marginBottom: '5px',
								}}
							>
								City
							</Typography>
							<TextField
								fullWidth
								variant='outlined'
								placeholder='dfg'
								name='city'
								value={formData.city}
								onChange={handleChange}
								sx={{
									backgroundColor: '#FFFFFF',
									color: '#858585',
									borderRadius: '8px',
								//	borderRadius: '8px',
									width: isDesktop ? '299px' : '100%',
									'& .MuiOutlinedInput-root': {
										'& fieldset': {
											border: 'none',
										},
										'&:hover fieldset': {
											border: 'none',
										},
										'&.Mui-focused fieldset': {
											border: 'none',
										},
									},
								}}
							/>
						</Box>
					</Grid>
					<Grid item xs={12} sm={5}>
						<Box sx={{ width: isDesktop ? '299px' : '100%', margin: '0 auto' }}>
							<Typography
								sx={{
									fontSize: '14px',
									fontWeight: '400',
									marginBottom: '5px',
								}}
							>
								State
							</Typography>
							<TextField
								fullWidth
								variant='outlined'
								placeholder='kjgf'
								name='state'
								value={formData.state}
								onChange={handleChange}
								sx={{
									backgroundColor: '#FFFFFF',
									color: '#858585',
									borderRadius: '8px',
								//	borderRadius: '8px',
									width: isDesktop ? '299px' : '100%',
									'& .MuiOutlinedInput-root': {
										'& fieldset': {
											border: 'none',
										},
										'&:hover fieldset': {
											border: 'none',
										},
										'&.Mui-focused fieldset': {
											border: 'none',
										},
									},
								}}
							/>
						</Box>
					</Grid>
					<Grid
						item
						xs={12}
						sx={{
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
						}}
					>
						<Button
							fullWidth
							variant='contained'
							color='primary'
							type='submit'
							sx={{
								borderRadius: '10px',
								padding: '10px 20px 10px 20px',
								backgroundColor: '#2EA4FE',
								color: '#000000',
								lineHeight: '30px',
								height: isDesktop ? '50px' : '33px',
								width: isDesktop ? '220px' : '138px',
								fontSize: isDesktop ? '20px' : '11px',
							//	lineHeight: '13.41px',
								fontWeight: '600',
								mt: isDesktop ? '43px' : '30px',
							}}
						>
							Guardar cambios
						</Button>
					</Grid>
				</Grid>
			</Box>
		</Box>
	)
}
