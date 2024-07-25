import { lazy } from 'react'

const A2Page0 = lazy(() => import('../../Units/Unit-1/A2-page-0'))

export const getA2Pages = () => {
	const pages = {
		'unit-1': {
			'page-0': <A2Page0 />,
			'page-1': <A2Page0 />,
		},
	}
	return pages
}
