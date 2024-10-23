import { Stack, Typography, Box } from '@mui/material'
import WebIcon from '@mui/icons-material/Web'
import PeopleIcon from '@mui/icons-material/People'
import ModeEditOutlineIcon from '@mui/icons-material/ModeEditOutline';
import Groups2Icon from '@mui/icons-material/Groups2';
import logo from '../../assets/imgLogin/LogoColor.png'

const CompMenuAdmin = ({ setActiveView, activeView, handleCloseDrawer }) => {
  const handleClick = (view) => {
    setActiveView(view)
    handleCloseDrawer()
  }

	return (
		<Stack
      sx={{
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
				<Box
					sx={{
            color: activeView === 'dashboard' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'dashboard' ? '#164773' : 'transparent',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '15px',
						// marginTop: '5px',
						cursor: 'pointer',
            paddingLeft: '25px',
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
				</Box>
				<Box
					sx={{
            color: activeView === 'docentes' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'docentes' ? '#164773' : 'transparent',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '15px',
						// marginTop: '5px',
						cursor: 'pointer',
            paddingLeft: '25px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'docentes' ? '#72797f' : 'normal',
              color: activeView !== 'docentes' ? 'white' : '#8988AA',
            },
					}}
					onClick={() => handleClick('docentes')}
				>
					<PeopleIcon />
					<Typography
						variant='p'
						sx={{
							fontWeight: 'bold',
						}}
					>
						Gestionar Docentes
					</Typography>
				</Box>
				<Box
					sx={{
            color: activeView === 'estudiantes' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'estudiantes' ? '#164773' : 'transparent',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '15px',
						// marginTop: '5px',
						cursor: 'pointer',
            paddingLeft: '25px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'estudiantes' ? '#72797f' : 'normal',
              color: activeView !== 'estudiantes' ? 'white' : '#8988AA',
            },
					}}
					onClick={() => handleClick('estudiantes')}
				>
					<PeopleIcon />
					<Typography
						variant='p'
						sx={{
							fontWeight: 'bold',
						}}
					>
						Gestionar Estudiantes
					</Typography>
				</Box>
        <Box
          sx={{
            color: activeView === 'cursos' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'cursos' ? '#164773' : 'transparent',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '15px',
            // marginTop: '5px',
            cursor: 'pointer',
            paddingLeft: '25px',
            paddingY: '15px',
            '&:hover': {
              backgroundColor: activeView !== 'cursos' ? '#72797f' : 'normal',
              color: activeView !== 'cursos' ? 'white' : '#8988AA',
            },
          }}
          onClick={() => handleClick('cursos')}
        >
          <Groups2Icon />
          <Typography
            variant='p'
            sx={{
              fontWeight: 'bold',
            }}
          >
            Gestionar Cursos
          </Typography>
        </Box>
				<Box
					sx={{
            color: activeView === 'asignaturas' ? 'white' : '#8988AA',
            backgroundColor: activeView === 'asignaturas' ? '#164773' : 'transparent',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '15px',
						// marginTop: '5px',
						cursor: 'pointer',
            paddingLeft: '25px',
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
							fontWeight: 'bold',
						}}
					>
						Gestionar asignaturas
					</Typography>
				</Box>
				
			</Stack>
		</Stack>
	)
}

export default CompMenuAdmin
