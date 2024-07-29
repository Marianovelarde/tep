import { lazy, Suspense } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import NavigationLayout from '../Components/NavigationLayout'
import PageSkeleton from '../Components/PageSkeleton'
import { A2SearchPage } from './utils/A2SearchPage'

export default function A2RouteHandler() {
	const { unit, page } = useParams()
	const { element, numberOfPages } = A2SearchPage(unit, page)

	if (element != undefined) {
		// page = page-1 => currentPage = 1
		const currentPage = Number(page.split('-').pop())
		const LazyElement = lazy(element)

		return (
			<NavigationLayout current={currentPage} pages={numberOfPages}>
				<Suspense fallback={<PageSkeleton />}>
					<LazyElement />
				</Suspense>
			</NavigationLayout>
		)
	} else return <Navigate replace to='/404' />
}
