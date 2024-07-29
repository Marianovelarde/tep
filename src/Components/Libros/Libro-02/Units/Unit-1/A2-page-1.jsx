export default function A2Page1() {
	// conseguir desktop mejor calidad
	return (
		<picture>
			<source
				media='(min-width:750px)'
				srcSet='/src/assets/Libro2/portada-mobile.webp'
			/>
			<img
				src='/src/assets/Libro2/portada-desktop.webp'
				alt='book cover A2'
				style={{ height: '100%', width: '100%' }}
			/>
		</picture>
	)
}
