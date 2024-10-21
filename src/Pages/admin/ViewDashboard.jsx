import { Stack, Typography } from '@mui/material'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import { styled } from '@mui/material/styles'
import BarChartIcon from '@mui/icons-material/BarChart'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'

const DashboardAdmin = ({ setActiveView }) => {
	const ColorButton = styled(Button)(({ theme }) => ({
		color: theme.palette.getContrastText('#164773'),
		backgroundColor: '#164773',
		'&:hover': {
			backgroundColor: '#103554',
		},
	}))

	return (
		<Stack paddingLeft={'300px'} paddingTop={'64px'}>
			<Stack paddingLeft={'20px'} paddingTop={'64px'}>
				<Typography
					color={'#2B3674'}
					sx={{
						fontWeight: 'bold',
					}}
					fontSize={'20px'}
				>
					Main Dashboard
				</Typography>
			</Stack>
			<Stack paddingLeft={'20px'} paddingTop={'30px'}>
				<Stack>
					<Typography color={'#2B3674'}>Accesos rápidos</Typography>
				</Stack>
				<Stack direction='row' spacing={2} paddingTop={'20px'}>
					<ColorButton
						variant='contained'
						sx={{
							height: '60px',
							width: '200px',
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('docentes')}
					>
						<BarChartIcon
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
							height: '60px',
							width: '200px',
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('estudiantes')}
					>
						<AttachMoneyIcon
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
							height: '60px',
							width: '200px',
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('libros')}
					>
						<AttachMoneyIcon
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
							height: '60px',
							width: '200px',
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('cursos')}
					>
						<AttachMoneyIcon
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
						<Typography paddingLeft={'10px'}>cursos</Typography>
					</ColorButton>
					<ColorButton
						variant='contained'
						sx={{
							height: '60px',
							width: '200px',
							display: 'flex',
							justifyContent: 'start',
							borderRadius: '15px',
						}}
						onClick={() => setActiveView('asignaturas')}
					>
						<AttachMoneyIcon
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
						<Typography paddingLeft={'10px'}>asignaturas</Typography>
					</ColorButton>
				</Stack>
				<Stack>
					<Stack paddingTop={'50px'}>
						<Typography color={'#2B3674'}>Estadisticas recientes</Typography>
					</Stack>
					<Stack direction='row' spacing={2} paddingTop={'20px'}>
						<Card
							sx={{
								height: '150px',
								width: '400px',
								display: 'flex',
								flexDirection: 'row',
								gap: '10px',
								alignItems: 'center',
								justifyContent: 'start',
							}}
						>
							<Stack>
								<BarChartIcon sx={{ color: '#4318FF', margin: '40px' }} />
							</Stack>
							<Stack>
								<Typography sx={{ opacity: '60%' }}>
									Número de cursos
								</Typography>
								<Typography>50</Typography>
							</Stack>
						</Card>
						<Card
							sx={{
								height: '150px',
								width: '400px',
								display: 'flex',
								flexDirection: 'row',
								gap: '10px',
								alignItems: 'center',
								justifyContent: 'start',
							}}
						>
							<Stack>
								<BarChartIcon sx={{ color: '#4318FF', margin: '40px' }} />
							</Stack>
							<Stack>
								<Typography sx={{ opacity: '60%' }}>Estudiantes</Typography>
								<Typography>1.000</Typography>
							</Stack>
						</Card>
						<Card
							sx={{
								height: '150px',
								width: '400px',
								display: 'flex',
								flexDirection: 'row',
								gap: '10px',
								alignItems: 'center',
								justifyContent: 'start',
							}}
						>
							<Stack>
								<BarChartIcon sx={{ color: '#4318FF', margin: '40px' }} />
							</Stack>
							<Stack>
								<Typography sx={{ opacity: '60%' }}>
									Número de Docentes
								</Typography>
								<Typography>20</Typography>
							</Stack>
						</Card>
					</Stack>
				</Stack>
			</Stack>
		</Stack>
	)
}

export default DashboardAdmin
