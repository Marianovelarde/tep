import { Stack, useMediaQuery, Typography } from '@mui/material'
import WebIcon from '@mui/icons-material/Web'
import PeopleIcon from '@mui/icons-material/People'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import logo from '../../assets/imgLogin/LogoColor.png'
import { useTheme } from '@emotion/react'
import { useNavigate } from 'react-router-dom'

const CompMenuAdmin = ({ setActiveView, activeView }) => {
	const navigate = useNavigate()

	const theme = useTheme()
	const md = useMediaQuery(theme.breakpoints.down('md'))
	const xs = useMediaQuery(theme.breakpoints.down('sm'))
	const lg = useMediaQuery(theme.breakpoints.up('md'))

	return (
		<Stack
			position='fixed'
			height='100vh'
			zIndex={5}
			bottom={0}
			backgroundColor='white'
			left={lg ? 0 : open ? 0 : '-100%'}
			top={lg ? 0 : '65px'}
			sx={{
				transition: 'left 1s !important',
				width: xs || md ? '100%' : '300px',
				boxShadow: xs ? 'none' : '0px 0px 5px 0px rgba(0,0,0,0.5)',
			}}
		>
			<Stack
				sx={{
					display: 'flex',
					justifyContent: 'center',
					alingItems: 'center',
					margin: xs ? '80px 30px 5px 5px' : '35px 15px 0px 35px',
					width: '100%',
					marginTop: xs ? '0px' : '',
				}}
			>
				<img
					src={logo}
					alt='Logo'
					style={{ width: '150px', marginLeft: '25px' }}
				/>
			</Stack>
			<Stack
				sx={{
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center',
					width: '100%',
					marginTop: '30px',
					borderBottom: xs ? 'none' : '1px solid lightgray',
				}}
			>
				<iconFrame sx={{ fontSizing: '20px' }} />
			</Stack>
			<Stack sx={{ paddingLeft: xs ? '55px' : '40px' }}>
				<Stack
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '35px',
						cursor: 'pointer',
					}}
					onClick={() => setActiveView('dashboard')}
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
				</Stack>
				<Stack
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
					}}
					onClick={() => setActiveView('docentes')}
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
				</Stack>
				<Stack
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
					}}
					onClick={() => setActiveView('estudiantes')}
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
				</Stack>
				<Stack
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
					}}
					onClick={() => setActiveView('asignaturas')}
				>
					<MenuBookIcon />
					<Typography
						variant='p'
						sx={{
							fontWeight: 'bold',
						}}
					>
						Gestionar asignaturas
					</Typography>
				</Stack>
				<Stack
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
					}}
					onClick={() => setActiveView('libros')}
				>
					<MenuBookIcon />
					<Typography
						variant='p'
						sx={{
							fontWeight: 'bold',
						}}
					>
						Gestionar Libros
					</Typography>
				</Stack>
				<Stack
					color='#8988AA'
					sx={{
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',

						gap: '15px',
						marginTop: '25px',
						cursor: 'pointer',
					}}
					onClick={() => setActiveView('cursos')}
				>
					<MenuBookIcon />
					<Typography
						variant='p'
						sx={{
							fontWeight: 'bold',
						}}
					>
						Gestionar Cursos
					</Typography>
				</Stack>
				
			</Stack>
		</Stack>
	)
}

export default CompMenuAdmin
