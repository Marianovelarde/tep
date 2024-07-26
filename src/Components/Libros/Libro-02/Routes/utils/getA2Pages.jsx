export const getA2Pages = () => {
	const pages = {
		'unit-1': {
			'page-0': () => import('../../Units/Unit-1/A2-page-0'),
			'page-1': () => import('../../Units/Unit-1/A2-page-1'),
		},
	}
	return pages
}
