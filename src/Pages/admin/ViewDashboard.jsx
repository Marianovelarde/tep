import { Box , Typography, CircularProgress } from '@mui/material'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import { styled } from '@mui/material/styles'
import BarChartIcon from '@mui/icons-material/BarChart'
import PersonIcon from '@mui/icons-material/Person';
import Groups2Icon from '@mui/icons-material/Groups2';
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import { useEffect, useState } from 'react'

const DashboardAdmin = ({ setActiveView }) => {

	const [courses, setCourses] = useState([])
	const [students, setStudents] = useState([])
	const [teachers, setTeachers] = useState([])
	const [loading, setLoading] = useState(true)
	const token = localStorage.getItem('token')
	

	useEffect(() => {
		setLoading(true)
        fetch('https://tep-back.onrender.com/api/courses', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                setCourses(data.data.length)
                console.log('Numero de cursos',data.data.length)
            })
            .catch((error) => console.error('Error fetching courses:', error
			))
			.finally(() => {
				setLoading(false)
			})

		
    }, [token]);

	useEffect(() => {
        fetch('https://tep-back.onrender.com/api/students', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                setStudents(data.data.length)
				setLoading(false)
                console.log('Numero de estudiantes',data.data.length)
            })
            .catch((error) => console.error('Error fetching students:', error));
		setLoading(false);
    }, [token]);

	useEffect(() => {
        fetch('https://tep-back.onrender.com/api/teachers', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((response) => response.json())
            .then((data) => {
                setTeachers(data.data.length)
				setLoading(false)
                console.log('Numero de docentes',data.data.length)
            })
            .catch((error) => console.error('Error fetching teachers:', error));
		setLoading(false);
    }, [token]);

	const ColorButton = styled(Button)(({ theme }) => ({
		color: theme.palette.getContrastText('#164773'),
		backgroundColor: '#164773',
		'&:hover': {
			backgroundColor: '#103554',
		},
	}))

	return (
		<Box sx={{ overflowY: 'auto', flex:1 }}>
			<Box paddingLeft={'20px'} paddingTop={'30px'}>
				<Typography
					sx={{
            color: '#2B3674',
						fontWeight: 'bold',
            fontSize: '20px',
					}}
				>
					Main Dashboard
				</Typography>
			</Box>
      <Typography 
        sx={{
          paddingLeft: '20px',
          paddingTop: '30px',
          color: '#2B3674',
        }}
      >
        Accesos rápidos
      </Typography>
      <Box>
				<Box sx={{display: 'flex', gap: '1rem', justifyContent: 'space-evenly', flexWrap: 'wrap', pt: 1 }}>
				<ColorButton
						variant='contained'
						sx={{
							height: '4.4rem',
							width: {xs: '12rem', md: '15%'},
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('libros')}
					>
						<PersonIcon
							sx={{
								backgroundColor: 'white',
								color: '#4318FF',
								borderRadius: '50%',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								height: '20px',
								width: '20px',
								padding: '10px',
							}}
						/>
						<Typography paddingLeft={'10px'}>libros</Typography>
					</ColorButton>
					<ColorButton
						variant='contained'
						sx={{
							height: '4.4rem',
							width: {xs: '12rem', md: '15%'},
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('docentes')}
					>
						<PersonIcon
							sx={{
								backgroundColor: 'white',
								color: '#4318FF',
								borderRadius: '50%',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								height: '20px',
								width: '20px',
								padding: '10px',
							}}
						/>
						<Typography paddingLeft={'10px'}>Docentes</Typography>
					</ColorButton>
					<ColorButton
						variant='contained'
						sx={{
							height: '4.4rem',
							width: {xs: '12rem', md: '15%'},
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('estudiantes')}
					>
						<PersonIcon
							sx={{
								backgroundColor: 'white',
								color: '#4318FF',
								borderRadius: '50%',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								height: '20px',
								width: '20px',
								padding: '10px',
							}}
						/>
						<Typography paddingLeft={'10px'}>Estudiantes</Typography>
					</ColorButton>
					<ColorButton
						variant='contained'
						sx={{
							height: '4.4rem',
							width: {xs: '12rem', md: '15%'},
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('cursos')}
					>
						<Groups2Icon
							sx={{
								backgroundColor: 'white',
								color: '#4318FF',
								borderRadius: '50%',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								height: '20px',
								width: '20px',
								padding: '10px',
							}}
						/>
						<Typography paddingLeft={'10px'}>Cursos</Typography>
					</ColorButton>
					<ColorButton
						variant='contained'
						sx={{
							height: '4.4rem',
							width: {xs: '12rem', md: '15%'},
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('asignaturas')}
					>
						<ModeEditOutlineIcon
							sx={{
								backgroundColor: 'white',
								color: '#4318FF',
								borderRadius: '50%',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								height: '20px',
								width: '20px',
								padding: '10px',
							}}
						/>
						<Typography paddingLeft={'10px'}>Asignaturas</Typography>
					</ColorButton>
				</Box>
				<Box>
        <Typography 
          sx={{
            paddingLeft: '20px',
            paddingTop: '50px',
            color: '#2B3674',
          }}
        >
          Estadisticas recientes
        </Typography>
					<Box sx={{ 
            width: '100%', 
            display: 'flex', 
            justifyContent: 'space-evenly', 
            flexWrap:'wrap',  
          }}>
						<Card
							sx={{
								height: '8rem',
								width: {xs: '20rem', xl: '25%'},
								display: 'flex',
								flexDirection: 'row',
								margin:'1rem',
								alignItems: 'center',
								justifyContent: 'start',
                borderRadius: '20px',
                backgroundColor: '#d9e3f7',
							}}
						>
							<Box>
								<BarChartIcon sx={{ color: '#4318FF', margin: '40px' }} />
							</Box>
							<Box>
								<Typography sx={{ opacity: '60%' }}>
									Número de cursos
								</Typography>
								<Typography>{loading ? <CircularProgress/> : courses}</Typography>
							</Box>
						</Card>
						<Card
							sx={{
								height: '8rem',
								width: {xs: '20rem', xl: '25%'},
								display: 'flex',
								flexDirection: 'row',
								margin: '1rem',
								alignItems: 'center',
								justifyContent: 'start',
                borderRadius: '20px',
                backgroundColor: '#d9e3f7',
							}}
						>
							<Box>
								<BarChartIcon sx={{ color: '#4318FF', margin: '40px' }} />
							</Box>
							<Box>
								<Typography sx={{ opacity: '60%' }}>Estudiantes</Typography>
								<Typography>{students}</Typography>
							</Box>
						</Card>
						<Card
							sx={{
								height: '8rem',
								width: {xs: '20rem', xl: '25%'},
								display: 'flex',
								flexDirection: 'row',
								margin: '1rem',
								alignItems: 'center',
								justifyContent: 'start',
                borderRadius: '20px',
                backgroundColor: '#d9e3f7',
							}}
						>
							<Box>
								<BarChartIcon sx={{ color: '#4318FF', margin: '40px' }} />
							</Box>
							<Box>
								<Typography sx={{ opacity: '60%' }}>
									Número de Docentes
								</Typography>
								<Typography>{teachers}</Typography>
							</Box>
						</Card>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}

export default DashboardAdmin
