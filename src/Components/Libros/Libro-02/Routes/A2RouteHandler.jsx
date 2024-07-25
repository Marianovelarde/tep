import { Navigate, useParams } from 'react-router-dom'
import A2Page0 from '../Units/Unit-1/A2-page-0'
import { lazy, Suspense } from 'react'

// problemas: pensar un skeleton, y redireccion a 404

export default function A2RouteHandler() {
	const { unit, page } = useParams()
	const element = searchPage(unit, page)
	// falta skeleton
	if (element != undefined) {
		return (
			<Suspense fallback={<div>Loading....</div>}>
				{element}
			</Suspense>
		)
	}
	else return <Navigate replace to='/404' />
}

// /book/A2/unit-1/page-0/

// deberia ir en otro archivo
const searchPage = (unit, page) => {
	const pageSearched = pages[unit][page]
	return pageSearched
}

const A2Test = lazy(() => import('../Units/Unit-1/A2-page-0'))

// deberia ir en otro archivo
const pages = {
	'unit-1': {
		'page-0': <A2Page0 />,
		'page-1': <A2Test />,
	},
}
