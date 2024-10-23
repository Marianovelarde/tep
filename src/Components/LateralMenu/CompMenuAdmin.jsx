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
          width: {xs: '100%', sm: '300px'},
          transition: 'left 1s ease-in-out',
          backgroundColor: 'white',
          boxShadow: {xs: 'none', sm: '0px 0px 5px 0px rgba(0,0,0,0.5)'},
          zIndex: 5,
        }}
		>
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
			<Stack sx={{ paddingLeft: {xs: '55px', md: '40px'} }}>
				<Box
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '15px',
						marginTop: '35px',
						cursor: 'pointer',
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
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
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
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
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
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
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
				
				<Box
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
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
				
			</Stack>
		</Stack>
	)
}

export default CompMenuAdmin
