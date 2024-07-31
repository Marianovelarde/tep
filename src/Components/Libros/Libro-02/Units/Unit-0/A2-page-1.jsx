export default function A2Page1() {
	return (
		<picture>
			<source
				media='(max-width:750px)'
				srcSet='/src/assets/Libro2/portada-mobile.webp'
			/>
			<img
				src='/src/assets/Libro2/portada-desktop.webp'
				alt='book cover A2'
				style={{
					height: '100%',
					width: '100%',
				}}
			/>
		</picture>
	)
}
