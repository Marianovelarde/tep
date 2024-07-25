import { Suspense } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { A2SearchPage } from './utils/A2SearchPage'
import PageSkeleton from '../Components/PageSkeleton'

export default function A2RouteHandler() {
	const { unit, page } = useParams()
	const element = A2SearchPage(unit, page)
	if (element != undefined) {
		return <Suspense fallback={<PageSkeleton />}>{element}</Suspense>
		// averiguar cual es la pagina de error
	} else return <Navigate replace to='/404' />
}
