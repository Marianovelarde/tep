import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchStudents } from '@/Redux/Slices/studentsSlice'
import { Stack, Typography } from '@mui/material'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Button from '@mui/material/Button'
import Modal from '@mui/material/Modal'
import Box from '@mui/material/Box'
import ModalCreateUser from './modalCreateUser'

const ViewStudents = () => {
	const dispatch = useDispatch()
	const [open, setOpen] = useState(false)
	const handleOpen = () => setOpen(true)
	const handleClose = () => setOpen(false)

	const { studentsList, status, error } = useSelector((state) => state.students)

	useEffect(() => {
		dispatch(fetchStudents())
	}, [dispatch])

	const style = {
		position: 'absolute',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		width: 400,
		bgcolor: 'background.paper',
		border: '2px solid #000',
		boxShadow: 24,
		p: 4,
	}

	const formatDate = (dateString) => {
		const date = new Date(dateString)
		const options = { year: 'numeric', month: 'long', day: 'numeric' }
		return date.toLocaleDateString('es-ES', options) // Cambia 'es-ES' por el locale que prefieras
	}

	console.log(studentsList)

	return (
		<Stack paddingLeft={'300px'} paddingTop={'64px'}>
			<Stack
				paddingLeft={'20px'}
				paddingTop={'64px'}
				display={'flex'}
				flexDirection={'row'}
				marginRight={2}
				justifyContent={'space-between'}
				alignItems={'center'}
			>
				<Typography
					color={'#2B3674'}
					sx={{
						fontWeight: 'bold',
					}}
					fontSize={'20px'}
				>
					Listado de estudiantes
				</Typography>
				<Button variant='contained' onClick={handleOpen}>
					<Typography>Registrar nuevo estudiante</Typography>
				</Button>
				<Modal
					open={open}
					onClose={handleClose}
					aria-labelledby='modal-modal-title'
					aria-describedby='modal-modal-description'
				>
					<Box sx={style}>
						<ModalCreateUser role={'student'} handleClose={handleClose} />
					</Box>
				</Modal>
			</Stack>
			{status === 'loading' && <Typography>Cargando estudiantes...</Typography>}
			{status === 'failed' && <Typography>Error: {error}</Typography>}
			<Stack>
				<TableContainer
					sx={{
						borderRadius: '8px',
						boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
						backgroundColor: '#f9fafc',
						marginTop: '40px',
					}}
				>
					<Table sx={{ minWidth: 650 }} aria-label='styled table'>
						<TableHead>
							<TableRow sx={{ backgroundColor: '#f1f3f5' }}>
								<TableCell>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Nombre
									</Typography>
								</TableCell>
								<TableCell align='left'>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Fecha de inscripcion
									</Typography>
								</TableCell>
								<TableCell align='left'>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Email
									</Typography>
								</TableCell>
								<TableCell align='left'>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										Telefono
									</Typography>
								</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{studentsList.map((student) => (
								<TableRow
									key={student.email}
									sx={{
										'&:last-child td, &:last-child th': { border: 0 },
										'&:hover': { backgroundColor: '#eef2f7' },
									}}
								>
									<TableCell
										component='th'
										scope='row'
										sx={{ color: '#164773' }}
									>
										{student.firstName} {student.lastName}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{formatDate(student.enrollmentDate)}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{student.email}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{student.phoneNumber}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>
			</Stack>
		</Stack>
	)
}

export default ViewStudents
