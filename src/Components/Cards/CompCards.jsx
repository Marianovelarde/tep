import {
	Button,
	Divider,
	Paper,
	Stack,
	Typography,
	useMediaQuery,
	useTheme,
} from '@mui/material'
import React from 'react'

const CompCards = () => {
	const theme = useTheme()
	const xs = useMediaQuery(theme.breakpoints.down('sm'))

	return (
		<Stack
			sx={{
				width: '100%',
				height: '120px',
				marginBottom: '20px',
				minWidth: xs ? '300px' : '480px',
				maxWidth: xs ? '90%' : '1200px',
				m: '5%',
			}}
		>
			<Paper
				variant='outlined'
				width={'100%'}
				sx={{
					padding: xs ? '10px' : '18px',
					display: 'flex',
					flexDirection: 'row',
					justifyContent: 'space-between',
					borderRadius: '10px',
				}}
			>
				<Stack
					sx={{
						marginRight: xs ? '10px' : '30px',
						width: 'auto',
					}}
				>
					<img
						src='https://img.freepik.com/free-photo/smiling-young-business-woman-glasses-with-pen-clipboard_155003-16271.jpg?t=st=1714689314~exp=1714692914~hmac=b3690649ae87383576e431a16e0dd6e8a853690df227b42f761428cebbfd84ac&w=740'
						alt=''
						style={{
							width: xs ? '150px' : '185px',
							height: xs ? '200px' : '230px',
						}}
					/>
				</Stack>
				<Stack
					sx={{
						width: xs ? '100%' : '80%', // Ajusta el ancho en pantallas pequeñas
						overflow: 'hidden', // Asegura que el contenido no se desborde
					}}
				>
					<Typography
						sx={{
							fontWeight: 600,
							fontSize: xs ? '16px' : '20px', // Ajusta el tamaño del texto en pantallas pequeñas
							marginBottom: xs ? '10px' : '20px',
						}}
						color={'primary'}
					>
						PRE-JUNIOR
					</Typography>

					<Divider />
					<Typography
						sx={{
							fontWeight: 600,
							fontSize: xs ? '12px' : '14px', // Ajusta el tamaño del texto en pantallas pequeñas
							marginTop: xs ? '10px' : '20px',
						}}
						color={'primary'}
					>
						Profesor:
					</Typography>
					<Typography
						sx={{
							fontWeight: 600,
							fontSize: xs ? '12px' : '14px', // Ajusta el tamaño del texto en pantallas pequeñas
							marginTop: xs ? '10px' : '20px',
						}}
						color={'primary'}
					>
						Inicio:
					</Typography>
					<Typography
						sx={{
							fontWeight: 600,
							fontSize: xs ? '12px' : '14px', // Ajusta el tamaño del texto en pantallas pequeñas
							marginTop: xs ? '10px' : '20px',
						}}
						color={'primary'}
					>
						Duración:
					</Typography>
					<Button
						disableElevation
						color='secondary'
						sx={{
							width: xs ? '100px' : '127px', // Ajusta el tamaño del botón en pantallas pequeñas
							height: xs ? '30px' : '37px',
							borderRadius: '20px',
							padding: '0px',
							marginTop: xs ? '10px' : '20px',
						}}
					>
						<Typography sx={{ fontSize: xs ? '12px' : '14px' }}>
							INICIAR CLASE
						</Typography>
					</Button>
				</Stack>
			</Paper>
		</Stack>
	)
}

export default CompCards
