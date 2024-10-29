import { Stack, Typography, Box, styled } from '@mui/material'
// import WebIcon from '@mui/icons-material/Web'
// import PeopleIcon from '@mui/icons-material/People'
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import LogoutIcon from '@mui/icons-material/Logout';

import logo from '../../assets/imgLogin/LogoColor.png'
import IconBook from '@/assets/icons/IconBook.jsx'
import IconTeacher from '@/assets/icons/IconTeacher.jsx'
import IconStudent from '@/assets/icons/IconStudent.jsx'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '@/Redux/Slices/userSlice';

const CompMenuAdmin = ({ setActiveView, activeView, handleCloseDrawer }) => {
  const handleClick = (view) => {
    setActiveView(view)
    handleCloseDrawer()
  }

  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const handleLogout = () => {
		dispatch(logout())
		localStorage.removeItem('token')
		navigate('/login')
	}

  const roleId = useSelector((state) => state.user.user.roleId.roleName);

	return (
		<Stack
      sx={{
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto',
        height: {xs: '100dvh', md: '100%'},
        minHeight: '100dvh',
        width: {xs: '100%', md: '300px'},
        transition: 'left 1s ease-in-out',
        backgroundColor: 'white',
        boxShadow: {xs: 'none', sm: '0px 0px 5px 0px rgba(0,0,0,0.5)'},
        zIndex: 5,
      }}
		>
      {/* menu header */}
			<Box
				sx={{
					display: 'flex',
					justifyContent: 'center',
					alingItems: 'center',
					width: '100%',
          paddingY: '30px',
          borderBottom: {xs: 'none', md: '1px solid lightgray'},
				}}
			>
				<img
					src={logo}
					alt='Logo'
					width= '150px'
				/>
			</Box>

      {/* menu content */}
			<Stack>
				{/* <Box
					sx={{
            color: activeView === 'dashboard' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'dashboard' ? '#164773' : 'transparent',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '15px',
						// marginTop: '5px',
						cursor: 'pointer',
            paddingLeft: '50px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'dashboard' ? '#72797f' : 'normal',
              color: activeView !== 'dashboard' ? 'white' : '#8988AA',
            },
					}}
					onClick={() => handleClick('dashboard')}
				>
					<WebIcon />
					<Typography
						variant='p'
						sx={{
							fontWeight: 'bold',
						}}
					>
						Dashboard
					</Typography>
				</Box> */}
                {roleId === 'Superadmin' &&
        <>
        <Box
          sx={{
            color: activeView === 'cursos' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'cursos' ? '#164773' : 'transparent',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: {xs:'26px', xl: '30px'},
            // marginTop: '5px',
            cursor: 'pointer',
            paddingLeft: '50px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'cursos' ? '#72797f' : 'normal',
              color: activeView !== 'cursos' ? 'white' : '#8988AA',
            },
          }}
          onClick={() => handleClick('cursos')}
        >
          <IconBook  />
          <Typography
            variant='p'
            sx={{
              fontSize: {xs: '16px', xl: '20px'},
              fontWeight: 'bold',
            }}
          >
            Cursos
          </Typography>
        </Box>
				<Box
					sx={{
            color: activeView === 'asignaturas' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'asignaturas' ? '#164773' : 'transparent',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '26px',
						// marginTop: '5px',
						cursor: 'pointer',
            paddingLeft: '50px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'asignaturas' ? '#72797f' : 'normal',
              color: activeView !== 'asignaturas' ? 'white' : '#8988AA',
            },
					}}
					onClick={() => handleClick('asignaturas')}
				>
					<ModeEditOutlineIcon />
					<Typography
						variant='p'
						sx={{
              fontSize: {xs: '16px', xl: '20px'},
							fontWeight: 'bold',
						}}
					>
						Niveles
					</Typography>
				</Box>
        <Box
          sx={{
            color: activeView === 'libros' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'libros' ? '#164773' : 'transparent',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: {xs:'26px', xl: '30px'},
            // marginTop: '5px',
            cursor: 'pointer',
            paddingLeft: '50px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'libros' ? '#72797f' : 'normal',
              color: activeView !== 'libros' ? 'white' : '#8988AA',
            },
          }}
          onClick={() => handleClick('libros')}
        >
          <IconBook  />
          <Typography
            variant='p'
            sx={{
              fontSize: {xs: '16px', xl: '20px'},
              fontWeight: 'bold',
            }}
          >
            libros
          </Typography>
        </Box>
      </>}	
				<Box
					sx={{
            color: activeView === 'docentes' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'docentes' ? '#164773' : 'transparent',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '26px',
						// marginTop: '5px',
						cursor: 'pointer',
            paddingLeft: '50px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'docentes' ? '#72797f' : 'normal',
              color: activeView !== 'docentes' ? 'white' : '#8988AA',
            },
					}}
					onClick={() => handleClick('docentes')}

				>
					<IconTeacher fill={activeView === 'docentes' ? 'white' : '#8988AA'} canHover={true} />
					<Typography
						variant='p'
						sx={{
              fontSize: {xs: '16px', xl: '20px'},
							fontWeight: 'bold',
						}}
					>
						Docentes
					</Typography>
				</Box>
				<Box
					sx={{
            color: activeView === 'estudiantes' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'estudiantes' ? '#164773' : 'transparent',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '26px',
						// marginTop: '5px',
						cursor: 'pointer',
            paddingLeft: '50px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'estudiantes' ? '#72797f' : 'normal',
              color: activeView !== 'estudiantes' ? 'white' : '#8988AA',
            },
					}}
					onClick={() => handleClick('estudiantes')}
				>
					<IconStudent  />
					<Typography
						variant='p'
						sx={{
              fontSize: {xs: '16px', xl: '20px'},
							fontWeight: 'bold',
						}}
					>
						Estudiantes
					</Typography>
				</Box>
			</Stack>

      {/* menu logout */}
      <Box
        sx={{
          height: '20%',
          borderTop: '1px solid #A3A1A1',
          color: '#8988AA',
        }}
      >
        <Box 
          onClick={handleLogout}
          sx={{
            display: 'flex',
            alignItems: 'center',
            marginY: 'auto',
            width: '100%',
            gap: '26px',
            paddingY: '25px',
            paddingLeft: '50px',
            cursor: 'pointer',
            color: '#8988AA',
          }}
        >
          <LogoutIcon />
          <Typography
            sx={{
              fontWeight: 'bold',
              fontSize: {xs: '13px', xl: '18px'},
              cursor: 'pointer',
            }}
          >
            Cerrar Sesión
          </Typography>

        </Box>
      </Box>

		</Stack>
	)
}

export default CompMenuAdmin
