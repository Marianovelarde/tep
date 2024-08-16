export const getA2Pages = () => {
	const pages = {
		// Portada + index
		'unit-0': {
			'page-1': () => import('../../Units/Unit-0/A2-unit-0-page-1'),
			'page-2': () => import('../../Units/Unit-0/A2-unit-0-page-2'),
			'page-3': () => import('../../Units/Unit-0/A2-unit-0-page-3'),
			'page-4': () => import('../../Units/Unit-0/A2-unit-0-page-4'),
			'page-5': () => import('../../Units/Unit-0/A2-unit-0-page-5'),
			'page-6': () => import('../../Units/Unit-0/A2-unit-0-page-6'),
		},
		'unit-1': {
			'page-1': () => import('../../Units/Unit-1/A2-unit-1-page-1'),
		},
	}
	return pages
}
