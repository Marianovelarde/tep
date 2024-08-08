import { lazy, Suspense } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import NavigationLayout from '../Components/NavigationLayout'
import PageSkeleton from '../Components/PageSkeleton'
import { A2SearchPage } from './utils/A2SearchPage'

export default function A2RouteHandler() {
	const { unit, page } = useParams()
	// result = {element, numberOfPages} | undefined
	const result = A2SearchPage(unit, page)

	if (result != undefined) {
		// page = page-1 => currentPage = 1
		const currentPage = Number(page.split('-').pop())
		const LazyElement = lazy(result.element)

		return (
			<NavigationLayout current={currentPage} pages={result.numberOfPages}>
				<Suspense fallback={<PageSkeleton />}>
					<LazyElement />
				</Suspense>
			</NavigationLayout>
		)
	} else return <Navigate replace to='/404' />
}
