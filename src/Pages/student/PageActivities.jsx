import {
	Box,
	Pagination,
	Stack,
	Typography,
	useMediaQuery,
} from '@mui/material'

import CompCardActivitiesStudent from '../../Components/Cards/CompCardActivitiesStudent'
import { useTheme } from '@mui/material'
import CompCardStudyMaterial from '../../Components/Cards/CompCardStudyMaterial'
import {
	ActivitiesCard,
	ActivitiesCardContainer,
	ActivitiesCardMobile,
	BookCard,
} from '@/Components'
import { selectBook } from '../../Redux/Slices/bookSlice'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'

const PageActivities = () => {
	const { bookId } = useParams() // Extrae el parámetro bookId de la URL
	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
	const selectedBook = useSelector((state) => state.books.selectedBook)
	const dispatch = useDispatch()

	useEffect(() => {
		if (bookId) {
			dispatch(selectBook(Number(bookId))) // Asegúrate de pasar bookId como número si es necesario
		}
	}, [dispatch, bookId])

	if (!selectedBook) {
		return <Typography>Loading...</Typography>
	}

	return (
		<Box sx={{ backgroundColor: '#EDEDED' }}>
			<Stack
				sx={{
					mt: '80px',
					ml: isDesktop ? '88px' : '30px',
					mr: isDesktop ? '88px' : '30px',
				}}
			>
				<Typography
					sx={{
						color: '#1F2633',
						fontSize: isDesktop ? '25px' : '16px',
						fontWeight: '700',
						lineHeight: '48px',
						mt: isDesktop ? '63px' : '46px',
						mb: isDesktop ? '16px' : '20px',
					}}
				>
					Mi material de estudio
				</Typography>

				{selectedBook && (
					<BookCard
						id={selectedBook.id}
						title={selectedBook.title}
						description={selectedBook.description}
						progress={selectedBook.progress}
						date={selectedBook.date}
						link={selectedBook.link}
					/>
				)}

				<Typography
					sx={{
						color: '#1F2633',
						fontSize: isDesktop ? '25px' : '16px',
						fontWeight: '700',
						lineHeight: '48px',
						mt: isDesktop ? '35px' : '46px',
						mb: isDesktop ? '19px' : '20px',
						display: isDesktop ? 'block' : 'none',
					}}
				>
					Actividades asignadas
				</Typography>

				<ActivitiesCardContainer />
			</Stack>
		</Box>
	)
}

export default PageActivities
