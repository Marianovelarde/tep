import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchTeachers } from '@/Redux/Slices/teachersSlice'
import { InputAdornment, OutlinedInput, Stack, Typography } from '@mui/material'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import SearchIcon from "@mui/icons-material/Search";

// import Modal from '@mui/material/Modal'
// import ViewCreateUser from './ViewCreateUser'

const ViewDocentes = ({ setActiveView }) => {
	const dispatch = useDispatch()
  
	const { teachersList, status, error } = useSelector((state) => state.teachers)
	useEffect(() => {
    dispatch(fetchTeachers())
	}, [dispatch])
  
  // version anterior para agregar user a partir de un modal
  // const [open, setOpen] = useState(false)
  // const handleOpen = () => setOpen(true)
  // const handleClose = () => setOpen(false)
	// const style = {
	// 	position: 'absolute',
	// 	top: '50%',
	// 	left: '50%',
	// 	transform: 'translate(-50%, -50%)',
	// 	width: 400,
	// 	bgcolor: 'background.paper',
	// 	border: '2px solid #000',
	// 	boxShadow: 24,
	// 	p: 4,
	// }

	return (
		<Stack 
      sx={{ 
        paddingY:'30px',
        paddingX: {xs: '', md:'50px', xl: '100px'},
      }}
    >
      {/* titulo */}
			<Stack
				paddingLeft={'20px'}
				display={'flex'}
				flexDirection={'row'}
				marginRight={2}
				justifyContent={'space-between'}
				alignItems={'center'}
        sx={{ marginBottom: '40px'}}
			>
				<Typography
					color={'#2B3674'}
					sx={{
						fontWeight: 'bold',
					}}
					fontSize={'20px'}
				>
					Listado de docentes
				</Typography>
				<Button variant='contained' onClick={() => setActiveView('createUser')}>
					<Typography>Registrar nuevo docente</Typography>
				</Button>
				{/* <Modal
					open={open}
					onClose={handleClose}
					aria-labelledby='modal-modal-title'
					aria-describedby='modal-modal-description'
				>
					<Box sx={style}>
						<ViewCreateUser role={'teacher'} handleClose={handleClose} />
					</Box>
				</Modal> */}
			</Stack>
      <Box>
        <OutlinedInput
          required
          placeholder='  Buscar profesor'
          sx={{
          
            color: "#858585",
            borderRadius: "40px",
            width: {xs: '320px', md: '443px'} ,
            height: "40px",
            border: "none",
            top:'15px ',
          
          }}
          startAdornment={
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          }
        />
      </Box>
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
										Especializacion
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
								<TableCell align='left'>
									<Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
										
									</Typography>
								</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{teachersList?.data?.map((teacher) => (
								<TableRow
									key={teacher.email}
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
										{teacher.firstName} {teacher.lastName}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{teacher.specialization}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{teacher.email}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773' }}>
										{teacher.phoneNumber}
									</TableCell>
									<TableCell align='left' sx={{ color: '#164773', cursor: 'pointer', fontWeight: '600' }}>
                  <Typography sx={{ fontWeight: 'bold', color: '#164773' }}>
                    ADMINISTRAR
									</Typography>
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

export default ViewDocentes
