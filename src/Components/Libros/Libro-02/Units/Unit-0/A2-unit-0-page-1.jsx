import { Box } from '@mui/material'

export default function A2Unit0Page1() {
	return (
		<picture className='picture'>
			<source
				media='(max-width:750px)'
				srcSet='/src/assets/Libro2/portada-mobile.webp'
			/>
			<Box
				component='img'
				src='/src/assets/Libro2/portada-desktop.webp'
				alt='book cover A2'
				sx={{
					height: '100%',
					width: '100%',
					maxWidth: '100%',
					maxHeight: '100%',
					objectFit: 'cover',
					objectPosition: 'center',
				}}
			/>
		</picture>
	)
}
