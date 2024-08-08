import { getA2Pages } from './getA2Pages'

export const A2SearchPage = (unit, page) => {
	const pages = getA2Pages()
	try {
		const element = pages[unit][page]
		// transforms the object into an array
		const numberOfPages = Object.keys(pages[unit]).length
		// element = content of the page; numberOfPages = number of pages in the unit
		return { element, numberOfPages }
	} catch (error) {
		return undefined
	}
}
