import NavigationLayout from '@/Components/bookComponents/globals/NavigationLayout/NavigationLayout'
import PageContainer from '@/Components/bookComponents/globals/PageContainer/PageContainer'
import { Navigate, useParams } from 'react-router-dom'
import SearchPageBook from './utils/SearchPageBook'
import BookHeader from '@/Components/bookComponents/globals/PageContainer/BookHeader'
import { Box } from '@mui/material'
import { useDispatch } from 'react-redux'
import { fetchExercises } from '@/Redux/Slices/completedExercisesSlice'
import { useEffect } from 'react'
export default function BookRouteHandler() {
	const { book, unit, page } = useParams()
	const { information, numberOfPages } = SearchPageBook(book, unit, page)

	const dispatch = useDispatch()
	useEffect(() => {
		dispatch(fetchExercises())
	}, [dispatch])

	if (information != undefined) {
		// page = page-1 => currentPage = 1
		const currentPage = Number(page.split('-').pop())

		if (isNaN(currentPage)) return <Navigate replace to='/404' />

		return (
			<Box>
				<BookHeader />
				<NavigationLayout current={currentPage} pages={numberOfPages}>
					<PageContainer
						firstPage={information.firstPage}
						secondPage={information.secondPage}
					/>
				</NavigationLayout>
			</Box>
		)
	} else return <Navigate replace to='/404' />
}
