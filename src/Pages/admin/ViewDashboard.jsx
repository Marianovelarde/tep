import { Box , Typography, CircularProgress, useMediaQuery } from '@mui/material'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import { styled, useTheme } from '@mui/material/styles'
import BarChartIcon from '@mui/icons-material/BarChart'
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';

import IconBook from '@/assets/icons/IconBook.jsx'
import IconTeacher from '@/assets/icons/IconTeacher.jsx'
import IconStudent from '@/assets/icons/IconStudent.jsx'

import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'


const DashboardAdmin = ({ setActiveView }) => {
  const theme = useTheme()
	const [courses, setCourses] = useState([])
	const [students, setStudents] = useState([])
	const [teachers, setTeachers] = useState([])
	const [loading, setLoading] = useState(true)
	const token = localStorage.getItem('token')

  const roleId = useSelector((state) => state.user.user.roleId.roleName);

  const isXLScreen = useMediaQuery(theme.breakpoints.up('xl'))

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
    // variant='contained'
    flexGrow: 1,
    height: '4.4rem',
    width: {xs: '12rem', lg: '19%', xl: '15%'},
    maxWidth: {xs:'300px', lg:'unset'},
    display: 'flex',
    justifyContent: 'start',
    borderRadius: '15px',
		color: theme.palette.getContrastText('#164773'),
		backgroundColor: '#164773',
		'&:hover': {
			backgroundColor: '#103554',
		},
	}))

  const StyledImgContainer = styled('div')(({ theme }) => ({
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderRadius: '50%',
    overflow: 'hidden',
    backgroundColor: 'white',
    color: '#4318FF',
    [theme.breakpoints.up('xl')]: {
      width: '52px',
      height: '52px',
    },
    [theme.breakpoints.between('xs', 'xl')]: {
      width: '44px',
      height: '44px',
    },
  }))

	return (
		<Box sx={{ overflowY: 'auto', minHeight: 'calc(100vh - 64px)', minWidth: {xs: '100%', md: 'calc(100vw - 300px)'} }}>
			<Box sx={{paddingLeft: {xs: '30px', md: '60px', xl: '120px'}, paddingTop:'30px'}}>
				<Typography
					sx={{
            color: '#2B3674',
						fontWeight: 'bold',
            fontSize: {xs: '24px', md: '28px', xl: '34px'},
            
					}}
				>
					Main Dashboard
				</Typography>
			</Box>
      <Typography 
        sx={{
          fontSize: {xs: '18px', md: '20px', xl: '24px'},
          paddingLeft: {xs: '30px', md: '60px', xl: '120px'},
          paddingTop: '30px',
          color: '#2B3674',
        }}
      >
        Accesos rápidos
      </Typography>
      <Box>
				<Box sx={{
          display: 'flex', 
          gap: {xs: '1rem', xl: '80px'}, 
          flexWrap: 'wrap', 
          paddingTop: '1.5rem', 
          paddingLeft: {xs: '30px', md: '60px', xl: '120px'},
          paddingRight: {xs: '30px', md: '60px'},
        }}>
        <ColorButton onClick={() => setActiveView('cursos')}
					>
            <StyledImgContainer>
              <IconBook alt='Icono del menú de cursos' width={isXLScreen ? '32' : '24'} />
            </StyledImgContainer>
						<Typography paddingLeft={'10px'} width={'120px'}>Cursos</Typography>
					</ColorButton>
					{roleId && roleId === 'Superadmin' && 
            <ColorButton onClick={() => setActiveView('asignaturas')}>
              <StyledImgContainer>
                <ModeEditOutlineIcon
                  sx={{
                    height: {xs: '20px', xl: '26px'},
                    width: {xs: '20px', xl: '26px'},
                  }}
                />
              </StyledImgContainer>
              <Typography paddingLeft={'10px'} width={'120px'}>Niveles</Typography>
            </ColorButton>
          }
		  {roleId && roleId === 'Superadmin' && 
            <ColorButton onClick={() => setActiveView('libros')}>
              <StyledImgContainer>
                <ModeEditOutlineIcon
                  sx={{
                    height: {xs: '20px', xl: '26px'},
                    width: {xs: '20px', xl: '26px'},
                  }}
                />
              </StyledImgContainer>
              <Typography paddingLeft={'10px'} width={'120px'}>libros</Typography>
            </ColorButton>
          }
          <ColorButton onClick={() => setActiveView('docentes')}>
            <StyledImgContainer>
              <IconTeacher fill="#4318FF" width={isXLScreen ? '26' : '20'}/>
            </StyledImgContainer>
						<Typography paddingLeft={'10px'} width={'120px'}>Docentes</Typography>
					</ColorButton>
					<ColorButton onClick={() => setActiveView('estudiantes')}>
            <StyledImgContainer>
              <IconStudent alt='Icono del menú de Estudiantes' width={isXLScreen ? '32' : '24'}/>
            </StyledImgContainer>
						<Typography paddingLeft={'10px'} width={'120px'}>Estudiantes</Typography>
					</ColorButton>
				</Box>
				<Box >
        <Typography 
          sx={{
            fontSize: {xs: '18px', md: '20px', xl: '24px'},
            paddingLeft: {xs: '30px', md: '60px', xl: '120px'},
            paddingTop: '50px',
            color: '#2B3674',
          }}
        >
          Estadisticas recientes
        </Typography>
        <Box sx={{ 
          width: '100%', 
          display: 'flex', 
          gap: {xs: '1rem', xl: '80px'}, 
          flexWrap: 'wrap', 
          paddingTop: '1.5rem', 
          paddingLeft: {xs: '30px', md: '60px', xl: '120px'},
          paddingRight: {xs: '30px', md: '60px'},
          
        }}>
          <Card
            sx={{
              height: '8rem',
              minWidth: {xs: '20rem', xl: '25%'},
              display: 'flex',
              flexDirection: 'row',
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
              minWidth: {xs: '20rem', xl: '25%'},
              display: 'flex',
              flexDirection: 'row',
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
              minWidth: {xs: '20rem', xl: '25%'},
              display: 'flex',
              flexDirection: 'row',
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