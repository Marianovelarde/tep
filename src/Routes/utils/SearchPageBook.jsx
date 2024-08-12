import { getA1Pages } from './getA1Pages'
import { getA2Pages } from './getA2Pages'
import getImages from './getImages'

export default function SearchPageBook(book, unit, page) {
	let pages = {}
	if (book === 'A2' || book === 'a2') {
		pages = getA2Pages()
	} else pages = getA1Pages()

	try {
		const exercises = pages[unit][page]
		const numberOfPages = Object.keys(pages[unit]).length
		const exercisesAndImages = getImages(exercises, book, unit, page)
		return { information: exercisesAndImages, numberOfPages }
	} catch (error) {
		return { information: undefined }
	}
}
