import A1Images from '@/assets/bookPages/book_A1-webp_fullHD/_bookA1'
import A2Images from '@/assets/bookPages/book_A2-webp_fullHD/_bookA2'

export default function getImages(exercises, book, unit, page) {
	let baseUrl = '/src/assets/bookPages/'
	const currentPage = Number(page.split('-').pop())
	let images
	if (book === 'A1') {
		baseUrl += 'book_A1-webp_fullHD'
		images = A1Images.units[unit][currentPage - 1]
	} else {
		images = A2Images.units[unit][currentPage - 1]
		baseUrl += 'book_A2-webp_fullHD'
	}
	const exercisesAndImages = exercises
	exercisesAndImages.firstPage = {
		...exercises.firstPage,
		urlImage: `${baseUrl}/${images[0]}`,
	}
	exercisesAndImages.secondPage = {
		...exercisesAndImages.secondPage,
		urlImage: `${baseUrl}/${images[1]}`,
	}
	return exercisesAndImages
}
