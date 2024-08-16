import ArrowLeft from '@/Icons/ArrowLeft'
import ArrowRight from '@/Icons/ArrowRight'
import { ArrowBack, ArrowForward, MenuBook } from '@mui/icons-material'
import { Box, Button, Stack } from '@mui/material'
import par from '../../Libros/libro_A2-webp_fullHD/page-001.webp'
import impar from '../../Libros/libro_A2-webp_fullHD/page-002.webp'

export default function ResponsivePageContainer() {
	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				width: '100%',

				alignItems: 'center',
				backgroundColor: '#ccc',
			}}
		>
			{/* Contenedor de Paginas */}
			<Stack
				sx={{
					display: 'flex',
					flexDirection: {
						xs: 'column',
						sm: 'row',
					},
					width: '100%',
					rowGap: '1rem',
					columnGap: '.5rem',
				}}
			>
				{/* Pagina par */}
				<Box>
					<Button
						variant='contained'
						size='small'
						startIcon={<MenuBook />}
						sx={{
							margin: '.5rem',
						}}
					>
						Ejercicio
					</Button>
					<img src={par} alt='pag1' width='100%' />
				</Box>
				{/* Pagina impar */}
				<Box>
					<Button
						variant='contained'
						size='small'
						startIcon={<MenuBook />}
						sx={{
							margin: '.5rem',
						}}
					>
						Ejercicio
					</Button>
					<img src={impar} alt='pag2' width='100%' />
				</Box>
			</Stack>

			{/* Botones de cambio de página */}
			<Box sx={{
                display: "flex",
                gap:"1rem"
            }}>
				<Button variant='contained' size='medium' startIcon={<ArrowBack />}>
					Anterior
				</Button>
				<Button variant='contained' size='medium' endIcon={<ArrowForward />}>
					Siguiente
				</Button>
			</Box>
		</Box>
	)
}
