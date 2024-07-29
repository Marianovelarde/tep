export const getA2Pages = () => {
	const pages = {
		'unit-1': {
			'page-1': () => import('../../Units/Unit-1/A2-page-1'),
			'page-2': () => import('../../Units/Unit-1/A2-page-2'),
			'page-3': () => import('../../Units/Unit-1/A2-page-3'),
		},
	}
	return pages
}
