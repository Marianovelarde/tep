import A1Images from '@/assets/bookPages/book_A1-webp_fullHD/_bookA1'
import A2Images from '@/assets/bookPages/book_A2-webp_fullHD/_bookA2'

export default function getImages(exercises, book, unit, page) {
	const currentPage = Number(page.split('-').pop())
	const basePaths = {
		A1: '/src/assets/bookPages/book_A1-webp_fullHD',
		A2: '/src/assets/bookPages/book_A2-webp_fullHD',
	}

	const images =
		book === 'A1'
			? A1Images.units[unit][currentPage - 1]
			: A2Images.units[unit][currentPage - 1]

	const baseUrl = basePaths[book]

	return {
		...exercises,
		firstPage: {
			...exercises.firstPage,
			urlImage: `${baseUrl}/${images[0]}`,
		},
		secondPage: {
			...exercises.secondPage,
			urlImage: `${baseUrl}/${images[1]}`,
		},
	}
}
