import A1Images from '@/assets/bookPages/book_A1-webp_fullHD/_bookA1'
import A2Images from '@/assets/bookPages/book_A2-webp_fullHD/_bookA2'

export default function getImages(exercises, book, unit, page) {
	const currentPage = Number(page.split('-').pop())
	const basePaths = {
		A1: '/src/assets/bookPages/book_A1-webp_fullHD',
		A2: '/src/assets/bookPages/book_A2-webp_fullHD',
	}

	let baseUrl = ''
	let images = []

	if (book === 'A1' || book === 'a1') {
		images = A1Images.units[unit][currentPage - 1]
		baseUrl = basePaths.A1
	} else {
		images = A2Images.units[unit][currentPage - 1]
		baseUrl = basePaths.A2
	}

	const result = {
		...exercises,
		firstPage: {
			...exercises.firstPage,
			urlImage: images[0] ? `${baseUrl}/${images[0]}` : null,
		},
		secondPage: {
			...exercises.secondPage,
			urlImage: images[1] ? `${baseUrl}/${images[1]}` : null,
		},
	}
	return result
}
