import { getA2Pages } from './getA2Pages'
export const A2SearchPage = (unit, page) => {
	const pages = getA2Pages()
	// unit = unit-1; page = page-0
	const element = pages[unit][page]
	return element
}
